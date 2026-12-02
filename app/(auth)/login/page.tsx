import { AuthShell } from "@/components/auth/auth-shell"
import { LoginForm } from "@/components/auth/login-form"
import type { Metadata } from "next"
import Link from "next/link"
import { authCompletionPath, safeReturnTo } from "@/lib/route-access"
import { LocalizedText } from "@/components/i18n/localized-text"
import { localizedMetadata } from "@/lib/localized-metadata"

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata({ title: "Sign In — HomeFix" })
}

const Login = async ({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>
}) => {
  const params = await searchParams
  const next = safeReturnTo(params.next)

  return (
    <AuthShell
      title="auth.welcomeBack"
      description="auth.signInDescription"
      footer={
        <>
          <LocalizedText messageKey="auth.newToHomeFix" />{" "}
          <Link
            href={
              next ? `/register?next=${encodeURIComponent(next)}` : "/register"
            }
            className="font-semibold text-forest underline-offset-4 hover:underline"
          >
            <LocalizedText messageKey="auth.createAccount" />
          </Link>
        </>
      }
    >
      <LoginForm redirectTo={authCompletionPath(next)} />
    </AuthShell>
  )
}

export default Login
