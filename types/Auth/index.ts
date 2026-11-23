export type UserRole = "user" | "admin"

export type UserStatus = "active" | "inactive" | "blocked"

export interface AuthUser {
  id: string
  fullName: string
  email: string
  phoneNumber: string
  companyName: string
  role: UserRole
  status?: UserStatus
  lastLogin?: string | null
  createdAt: string
}

export interface QuoteRequest {
  _id: string
  productName: string
  productId: string
  quantity: number
  businessEmail: string
  status: string
  additionalRequirements?: string | null
  createdAt: string
}

// Register Response
export interface RegisterResponse {
  success: boolean
  message: string
  token: string
  user: AuthUser
  quoteRequestsCount: number
  quoteRequests: QuoteRequest[]
}

// Profile Response
export interface ProfileResponse {
  success: boolean
  user: AuthUser
  quoteRequestsCount: number
  quoteRequests: QuoteRequest[]
}

//Forgot Password
export interface ForgotPasswordResponse {
  success: boolean
  message: string
  email: string
  resetToken?: string
  expiresIn?: string
  resetEndpoint?: string
}

//Reset Password
export interface ResetPasswordResponse {
  success: boolean
  message: string
}
