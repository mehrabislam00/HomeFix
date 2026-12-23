import "server-only"

import {
  MongoNetworkError,
  MongoOperationTimeoutError,
  MongoServerClosedError,
  MongoServerSelectionError,
  MongoTopologyClosedError,
} from "mongodb"
import { cache } from "react"
import { headers } from "next/headers"

import { getAuth } from "@/lib/auth"

const SESSION_RETRY_DELAY_MS = 200

function isTransientMongoError(error: unknown): boolean {
  let current = error
  while (current instanceof Error) {
    if (
      current instanceof MongoNetworkError ||
      current instanceof MongoOperationTimeoutError ||
      current instanceof MongoServerClosedError ||
      current instanceof MongoServerSelectionError ||
      current instanceof MongoTopologyClosedError
    ) {
      return true
    }
    current = current.cause
  }
  return false
}

export const getServerAuthSession = cache(async () => {
  const requestHeaders = await headers()
  const readSession = async () => {
    const auth = await getAuth()
    return auth.api.getSession({
      headers: requestHeaders,
      query: { disableCookieCache: true },
    })
  }

  try {
    return await readSession()
  } catch (error) {
    if (!isTransientMongoError(error)) throw error

    console.warn(
      "Transient MongoDB error while verifying the session; retrying once."
    )
    await new Promise((resolve) => setTimeout(resolve, SESSION_RETRY_DELAY_MS))
    return readSession()
  }
})
