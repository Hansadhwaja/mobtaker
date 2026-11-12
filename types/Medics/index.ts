import type { ApiResponse, BaseColor, LocalizedText } from "../common.types"

export interface MedicsHeroBannerSection {
  logoUrl: string
  logoText: LocalizedText
  title: LocalizedText
  titleHighlight: LocalizedText
  description: LocalizedText
  primaryButtonText: LocalizedText
  primaryButtonUrl: string
  secondaryButtonText: LocalizedText
  secondaryButtonUrl: string
  backgroundImageUrl: string
}

export interface MedicsAboutSection {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  imageUrl: string
}

export interface MedicsInnovatorPageData {
  _id: string
  heroBannerSection: MedicsHeroBannerSection
  aboutSection: MedicsAboutSection
  colorTheme: BaseColor
  createdAt: string
  updatedAt: string
  __v: number
}

export type MedicsInnovatorApiResponse = ApiResponse<MedicsInnovatorPageData>
