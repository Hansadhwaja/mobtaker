import { ApiResponse, LocalizedText } from "../common.types"

export type CTASection = {
  _id: string
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  primaryButtonText: LocalizedText
  primaryButtonUrl: string
  secondaryButtonText: LocalizedText
  secondaryButtonUrl: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type CTAResponse = ApiResponse<CTASection>
