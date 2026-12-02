/** Tiny client-side validators shared by the auth forms. Each returns an error message or "". */
import type { MessageKey } from "@/lib/i18n"

type Translate = (key: MessageKey) => string

export const required = (label: string, t?: Translate) => (v: string) =>
  v.trim()
    ? ""
    : t
      ? t("auth.requiredTemplate").replace("{label}", label)
      : `${label} is required.`

export const email = (v: string, t?: Translate) => {
  if (!v.trim()) return t?.("auth.emailRequired") ?? "Email is required."
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
    ? ""
    : (t?.("auth.validEmail") ?? "Enter a valid email address.")
}

export const password = (v: string, t?: Translate) => {
  if (!v) return t?.("auth.passwordRequired") ?? "Password is required."
  return v.length >= 8
    ? ""
    : (t?.("auth.passwordMin") ?? "Use at least 8 characters.")
}

export type FieldErrors<T extends string> = Partial<Record<T, string>>
