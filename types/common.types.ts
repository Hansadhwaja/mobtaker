export type LocalizedText = {
  en: string
  ar: string
}

export type ApiResponse<T> = {
  success: boolean
  message: string
  data: T
}

export type BaseColor = "blue" | "red"
