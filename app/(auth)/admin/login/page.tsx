import { AdminLoginForm } from "@/components/auth/admin-login-form"
import { AuthShell } from "@/components/auth/auth-shell"
import type { Metadata } from "next"
import { authCompletionPath, safeReturnTo } from "@/lib/route-access"
import { localizedMetadata } from "@/lib/localized-metadata"

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata({
    title: "Admin Login — HomeFix",
    robots: { index: false, follow: false },
  })
}

const AdminLogin = async ({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>
}) => {
  const params = await searchParams
  const next = safeReturnTo(params.next)

  return (
    <AuthShell
      variant="admin"
      title="auth.adminSignIn"
      description="auth.adminDescription"
    >
      <AdminLoginForm redirectTo={authCompletionPath(next)} />
    </AuthShell>
  )
}

export default AdminLogin
