import { ApiResponse, BaseColor, LocalizedText } from "../common.types"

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
  workTogetherSection: WorkTogetherSection
  colorTheme: BaseColor
  createdAt: string
  updatedAt: string
}

// API Response
export type ProjectsInnovatorResponse = ApiResponse<ProjectsInnovatorData>
