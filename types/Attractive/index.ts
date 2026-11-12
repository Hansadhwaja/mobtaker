import { ApiResponse, BaseColor, LocalizedText } from "../common.types"
import { ProductsSectionType } from "../Shop"

// Hero Banner
export interface AttractiveHeroBannerSection {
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

// About
export interface AttractiveAboutSection {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  imageUrl: string
}

// Work Together
export interface AttractiveWorkTogetherSection {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  primaryButtonText: LocalizedText
  primaryButtonUrl: string
  secondaryButtonText: LocalizedText
  secondaryButtonUrl: string
}

// Main CMS Data
export interface AttractiveData {
  _id: string
  colorTheme: BaseColor
  heroBannerSection: AttractiveHeroBannerSection
  aboutSection: AttractiveAboutSection
  productsSection: ProductsSectionType
  workTogetherSection: AttractiveWorkTogetherSection
  createdAt: string
  updatedAt: string
}

// API Response
export type AttractiveResponse = ApiResponse<AttractiveData>
