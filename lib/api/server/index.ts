export type FetchDataOptions = {
  params?: Record<string, string | number | boolean | undefined>
  options?: RequestInit
}

const API_BASE_URL = process.env.API_BASE_URL!

if (!API_BASE_URL) {
  throw new Error("API_BASE_URL is not defined")
}

export async function fetchData<T>(
  endpoint: string,
  { params, options }: FetchDataOptions = {}
): Promise<T> {
  const searchParams = new URLSearchParams()

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.set(key, String(value))
      }
    })
  }

  const baseUrl = API_BASE_URL.replace(/\/$/, "")
  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`
  const queryString = searchParams.toString()

  const url = `${baseUrl}${path}${queryString ? `?${queryString}` : ""}`

  const response = await fetch(url, {
    ...options,
    headers: {
      Accept: "application/json",
      ...options?.headers,
    },
  })

  if (!response.ok) {
    throw new Error(
      `Failed to fetch ${endpoint}: ${response.status} ${response.statusText}`
    )
  }

  return response.json() as Promise<T>
}
