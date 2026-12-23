import { NextResponse, type NextRequest } from "next/server"

import { getAuth } from "@/lib/auth"
import { exchangeAndStoreAccessToken } from "@/lib/server-jwt"
import {
  destinationForRole,
  requiredRoleForPath,
  safeReturnTo,
} from "@/lib/route-access"

export async function GET(request: NextRequest) {
  const returnTo = safeReturnTo(request.nextUrl.searchParams.get("next"))
  try {
    const auth = await getAuth()
    const [sessionResult, tokenResult] = await Promise.allSettled([
      auth.api.getSession({
        headers: request.headers,
        query: { disableCookieCache: true },
      }),
      exchangeAndStoreAccessToken(),
    ])

    if (tokenResult.status === "rejected") {
      console.error(
        "Unable to exchange the Better Auth session for JWT.",
        tokenResult.reason
      )
    }

    if (sessionResult.status === "rejected") {
      throw sessionResult.reason
    }

    const session = sessionResult.value
    const role = session?.user.role
    const destination = destinationForRole(role, returnTo)
    if (!destination) {
      const loginPath =
        requiredRoleForPath(returnTo ?? "") === "admin"
          ? "/admin/login"
          : "/login"
      const loginUrl = new URL(loginPath, request.url)
      if (returnTo) loginUrl.searchParams.set("next", returnTo)
      const response = NextResponse.redirect(loginUrl)
      response.cookies.delete("homefix-registration-role")
      return response
    }

    const response = NextResponse.redirect(new URL(destination, request.url))
    response.cookies.delete("homefix-registration-role")
    return response
  } catch (error) {
    console.error("Unable to complete authentication redirect.", error)
    const response = NextResponse.json(
      { error: "Unable to verify your session. Please try again shortly." },
      { status: 503, headers: { "Retry-After": "3" } }
    )
    response.cookies.delete("homefix-registration-role")
    return response
  }
}
