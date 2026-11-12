import { ApiResponse, BaseColor, LocalizedText } from "../common.types"
import { BusinessAreaCard } from "../Services"

// Hero Banner
export interface HeroBannerSection {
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
export interface AboutSection {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  imageUrl: string
}

// Business Areas

export interface InnovatorBusinessAreasSection {
  title: LocalizedText
  description: LocalizedText
  areas: BusinessAreaCard[]
}

// Work Together
export interface WorkTogetherSection {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  primaryButtonText: LocalizedText
  primaryButtonUrl: string
  secondaryButtonText: LocalizedText
  secondaryButtonUrl: string
}

// Main CMS Data
export interface ProjectsInnovatorData {
  _id: string
  heroBannerSection: HeroBannerSection
  aboutSection: AboutSection
  businessAreasSection: InnovatorBusinessAreasSection
  workTogetherSection: WorkTogetherSection
  colorTheme: BaseColor
  createdAt: string
  updatedAt: string
}

// API Response
export type ProjectsInnovatorResponse = ApiResponse<ProjectsInnovatorData>
