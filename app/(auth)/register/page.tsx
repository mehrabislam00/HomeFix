import { cookies } from "next/headers"

import { AuthShell } from "@/components/auth/auth-shell"
import { RegisterForm } from "@/components/auth/register-form"
import type { Metadata } from "next"
import Link from "next/link"
import { authCompletionPath, safeReturnTo } from "@/lib/route-access"
import { LocalizedText } from "@/components/i18n/localized-text"
import { localizedMetadata } from "@/lib/localized-metadata"

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata({ title: "Create Account — HomeFix" })
}

const Register = async ({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>
}) => {
  const params = await searchParams
  const next = safeReturnTo(params.next)
  const savedRole = (await cookies()).get("homefix-registration-role")?.value
  const initialRole = savedRole === "technician" ? "technician" : "customer"

  return (
    <AuthShell
      title="auth.createAccountTitle"
      description="auth.createAccountDescription"
      footer={
        <>
          <LocalizedText messageKey="auth.alreadyHaveAccount" />{" "}
          <Link
            href={next ? `/login?next=${encodeURIComponent(next)}` : "/login"}
            className="font-semibold text-forest underline-offset-4 hover:underline"
          >
            <LocalizedText messageKey="nav.signIn" />
          </Link>
        </>
      }
    >
      <RegisterForm
        initialRole={initialRole}
        redirectTo={authCompletionPath(next)}
      />
    </AuthShell>
  )
}

export default Register
