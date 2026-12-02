"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Lock, Mail, UserRound } from "lucide-react"

import { AuthError, AuthSubmit } from "@/components/auth/auth-submit"
import { FormField } from "@/components/auth/form-field"
import { GoogleAuth } from "@/components/auth/google-button"
import { RolePicker } from "@/components/auth/role-picker"
import { type AuthResult, type RegisterValues } from "@/lib/auth-types"
import {
  email as validateEmail,
  password as validatePassword,
  required,
  type FieldErrors,
} from "@/lib/validation"
import { authClient } from "@/lib/auth-client"
import { useLanguage } from "@/components/i18n/language-provider"

type Errors = FieldErrors<"name" | "email" | "password" | "confirm">

export function RegisterForm({
  onSubmit,
  onGoogleSignIn,
  redirectTo = "/auth/complete",
  initialRole = "customer",
}: {
  onSubmit?: (values: RegisterValues) => Promise<AuthResult>
  /** Starts your existing provider's Google flow using the selected public role. */
  onGoogleSignIn?: (role?: RegisterValues["role"]) => Promise<AuthResult>
  redirectTo?: string
  initialRole?: RegisterValues["role"]
}) {
  const { t } = useLanguage()
  const router = useRouter()
  const [role, setRole] = useState<RegisterValues["role"]>(initialRole)
  const [errors, setErrors] = useState<Errors>({})
  const [formError, setFormError] = useState("")
  const [pending, setPending] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formdata = new FormData(e.currentTarget)
    const values: RegisterValues = {
      role,
      name: String(formdata.get("name") ?? ""),
      email: String(formdata.get("email") ?? ""),
      password: String(formdata.get("password") ?? ""),
    }
    const confirm = String(formdata.get("confirm") ?? "")

    const next: Errors = {
      name: required(t("auth.fullName"), t)(values.name),
      email: validateEmail(values.email, t),
      password: validatePassword(values.password, t),
      confirm: confirm
        ? confirm === values.password
          ? ""
          : t("auth.passwordsMismatch")
        : t("auth.confirmPasswordRequired"),
    }
    setErrors(next)
    setFormError("")
    if (Object.values(next).some(Boolean)) return

    setPending(true)
    let navigating = false
    try {
      let result: AuthResult
      if (onSubmit) {
        result = await onSubmit(values)
      } else {
        const { error } = await authClient.signUp.email({
          name: values.name,
          email: values.email,
          password: values.password,
          role: values.role,
          callbackURL: redirectTo,
        })

        result = error
          ? { ok: false, error: error.message || t("auth.createAccountFailed") }
          : { ok: true }
      }

      if (result.ok) {
        document.cookie =
          "homefix-registration-role=; Path=/; Max-Age=0; SameSite=Lax"
        router.replace(redirectTo)
        navigating = true
      } else {
        setFormError(result.error)
      }
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : t("auth.createAccountFailed")
      )
    } finally {
      if (!navigating) setPending(false)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <GoogleAuth
        onGoogleSignIn={onGoogleSignIn}
        redirectTo={redirectTo}
        role={role}
        note={t("auth.selectedAccountType")}
      />
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <AuthError message={formError} />
        <RolePicker
          value={role}
          onChange={(nextRole) => {
            setRole(nextRole)
            document.cookie = `homefix-registration-role=${nextRole}; Path=/; Max-Age=1800; SameSite=Lax`
          }}
        />
        <FormField
          label={t("auth.fullName")}
          name="name"
          icon={UserRound}
          autoComplete="name"
          placeholder={t("auth.namePlaceholder")}
          error={errors.name}
        />
        <FormField
          label={t("auth.email")}
          name="email"
          type="email"
          icon={Mail}
          autoComplete="email"
          placeholder={t("auth.emailPlaceholder")}
          error={errors.email}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            label={t("auth.password")}
            name="password"
            icon={Lock}
            revealable
            autoComplete="new-password"
            placeholder={t("auth.passwordMinPlaceholder")}
            error={errors.password}
          />
          <FormField
            label={t("auth.confirmPassword")}
            name="confirm"
            icon={Lock}
            revealable
            autoComplete="new-password"
            placeholder={t("auth.repeatPasswordPlaceholder")}
            error={errors.confirm}
          />
        </div>
        <AuthSubmit
          pending={pending}
          pendingLabel={t("auth.creatingAccount")}
        >
          {t("auth.createAccountButton")}
        </AuthSubmit>
      </form>
    </div>
  )
}
