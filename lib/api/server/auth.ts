import "server-only"

import { cookies } from "next/headers"
import { fetchData, type FetchDataOptions } from "."
import type { AuthUser, ProfileResponse } from "@/types"

const ACCESS_TOKEN_COOKIE = process.env.ACCESS_TOKEN!

if (!ACCESS_TOKEN_COOKIE) {
  throw new Error("ACCESS_TOKEN is not defined")
}

export async function getAuthToken(): Promise<string | undefined> {
  const cookieStore = await cookies()

  return cookieStore.get(ACCESS_TOKEN_COOKIE)?.value
}

export async function fetchAuthData<T>(
  endpoint: string,
  options: FetchDataOptions = {}
): Promise<T> {
  const token = await getAuthToken()

  if (!token) {
    throw new Error("Unauthorized")
  }

  return fetchData<T>(endpoint, {
    ...options,
    options: {
      ...options.options,
      cache: "no-store",
      headers: {
        ...options.options?.headers,
        Authorization: `Bearer ${token}`,
      },
    },
  })
}

export async function getCurrentProfile(): Promise<ProfileResponse | null> {
  try {
    return await fetchAuthData<ProfileResponse>("/api/auth/profile")
  } catch {
    return null
  }
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const profile = await getCurrentProfile()

  return profile?.user ?? null
}
