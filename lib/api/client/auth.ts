import type {
  ForgotPasswordFormValues,
  LoginFormValues,
  RegisterFormValues,
  ResetPasswordFormValues,
} from "@/schemas/auth"
import type {
  ForgotPasswordResponse,
  RegisterResponse,
  ResetPasswordResponse,
} from "@/types"

export async function postAuth<TResponse, TBody = undefined>(
  endpoint: string,
  body?: TBody
): Promise<TResponse> {
  const response = await fetch(endpoint, {
    method: "POST",
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    ...(body !== undefined && {
      body: JSON.stringify(body),
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || `Request failed: ${response.status}`)
  }

  return data as TResponse
}

export async function putAuth<TResponse, TBody = undefined>(
  endpoint: string,
  body?: TBody
): Promise<TResponse> {
  const response = await fetch(endpoint, {
    method: "PUT",
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    ...(body !== undefined && {
      body: JSON.stringify(body),
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || `Request failed: ${response.status}`)
  }

  return data as TResponse
}

export const register = (data: RegisterFormValues) =>
  postAuth<RegisterResponse, RegisterFormValues>("/api/auth/register", data)

export const login = (data: LoginFormValues) =>
  postAuth<RegisterResponse, LoginFormValues>("/api/auth/login", data)

export const logout = () =>
  postAuth<{ success: boolean; message: string }>("/api/auth/logout")

export const forgotPassword = (data: ForgotPasswordFormValues) =>
  postAuth<ForgotPasswordResponse, ForgotPasswordFormValues>(
    "/api/auth/forgot-password",
    data
  )

type ResetPasswordRequestValues = ResetPasswordFormValues & { token: string }

export const resetPassword = (data: ResetPasswordRequestValues) =>
  postAuth<ResetPasswordResponse, ResetPasswordRequestValues>(
    "/api/auth/reset-password",
    data
  )
