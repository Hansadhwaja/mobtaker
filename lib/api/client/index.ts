type RequestDataOptions<TBody> = {
  params?: Record<string, string | number | boolean | undefined>
  body?: TBody
  options?: RequestInit
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL is not defined")
}

const createUrl = (
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined>
) => {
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

  return `${baseUrl}${path}${queryString ? `?${queryString}` : ""}`
}

async function requestData<TResponse, TBody = unknown>(
  endpoint: string,
  method: "POST" | "PUT" | "PATCH" | "DELETE",
  { params, body, options }: RequestDataOptions<TBody> = {}
): Promise<TResponse> {
  const url = createUrl(endpoint, params)

  const response = await fetch(url, {
    method,
    credentials: "include",
    ...options,
    headers: {
      Accept: "application/json",
      ...(body !== undefined && {
        "Content-Type": "application/json",
      }),
      ...options?.headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) {
    throw new Error(
      `Failed to ${method} ${endpoint}: ${response.status} ${response.statusText}`
    )
  }

  return response.json() as Promise<TResponse>
}

export function postData<TResponse, TBody = unknown>(
  endpoint: string,
  options?: RequestDataOptions<TBody>
) {
  return requestData<TResponse, TBody>(endpoint, "POST", options)
}

export function putData<TResponse, TBody = unknown>(
  endpoint: string,
  options?: RequestDataOptions<TBody>
) {
  return requestData<TResponse, TBody>(endpoint, "PUT", options)
}

export function patchData<TResponse, TBody = unknown>(
  endpoint: string,
  options?: RequestDataOptions<TBody>
) {
  return requestData<TResponse, TBody>(endpoint, "PATCH", options)
}

export function deleteData<TResponse>(
  endpoint: string,
  options?: Omit<RequestDataOptions<never>, "body">
) {
  return requestData<TResponse>(endpoint, "DELETE", options)
}
