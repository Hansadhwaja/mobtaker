import { ApiResponse, LocalizedText } from "../common.types"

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

// Products
export interface ProductBadge {
  id: string
  en: string
  ar: string
}

export interface AttractiveProduct {
  id: string
  image: string
  brand: LocalizedText
  name: LocalizedText
  description: LocalizedText
  badges: ProductBadge[]
  buttonText: LocalizedText
  buttonUrl: string
}

export interface AttractiveProductsSection {
  title: LocalizedText
  description: LocalizedText
  products: AttractiveProduct[]
  viewAllButtonText: LocalizedText
  viewAllButtonUrl: string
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
  heroBannerSection: AttractiveHeroBannerSection
  aboutSection: AttractiveAboutSection
  productsSection: AttractiveProductsSection
  workTogetherSection: AttractiveWorkTogetherSection
  createdAt: string
  updatedAt: string
}

// API Response
export type AttractiveResponse = ApiResponse<AttractiveData>
