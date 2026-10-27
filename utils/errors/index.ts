import type { FetchBaseQueryError } from "@reduxjs/toolkit/query"

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null

export const getErrorMessage = (
  error: unknown,
  fallback = "Something went wrong. Please try again."
): string => {
  if (!isRecord(error)) return fallback

  if ("status" in error && "data" in error) {
    const apiError = error as FetchBaseQueryError

    if (!("data" in apiError) || !isRecord(apiError.data)) {
      return fallback
    }

    const data = apiError.data

    if (isRecord(data.error) && typeof data.error.message === "string") {
      return data.error.message
    }

    if (typeof data.message === "string") {
      return data.message
    }
  }

  if (typeof error.message === "string") {
    return error.message
  }

  return fallback
}
