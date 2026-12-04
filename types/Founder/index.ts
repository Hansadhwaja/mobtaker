import { ApiResponse, LocalizedText } from "../common.types"

// Founder Profile
export interface FounderProfile {
  image: string
  role: LocalizedText
  name: LocalizedText
  subtitle: LocalizedText
}

// Founder Biography Section
export interface FounderBiographyPoint {
  id: string
  en: string
  ar: string
}

export interface FounderBiographySection {
  title: LocalizedText
  points: FounderBiographyPoint[]
}

// Founder Company
export interface FounderCompany {
  id: string
  numberBadge: string
  name: LocalizedText
  description: LocalizedText
  linkUrl: string
  order: number
  isActive: boolean
}

// Founder Message Section
export interface FounderMessageSection {
  eyebrow: LocalizedText
  heading: LocalizedText
  greeting: LocalizedText
  introParagraphs: LocalizedText[]
  companiesHeading: LocalizedText
  companies: FounderCompany[]
  closingParagraphs: LocalizedText[]
  signOff: LocalizedText
  signatureName: LocalizedText
}

// Founder Commitment Card
export interface FounderCommitmentCard {
  label: LocalizedText
  title: LocalizedText
  description: LocalizedText
  linkUrl: string
}

// Founder Showcase Section
export interface FounderShowcaseSection {
  image: string
  label: LocalizedText
  title: LocalizedText
  commitmentCard: FounderCommitmentCard
  bottomTagline: LocalizedText
}

// Founder Data
export interface FounderData {
  _id: string
  founderProfile: FounderProfile
  messageSection: FounderMessageSection
  showcaseSection: FounderShowcaseSection
  biographySection: FounderBiographySection
  isActive: boolean
  createdAt: string
  updatedAt: string
  __v: number
}

// Founder API Response
export type FounderResponse = ApiResponse<FounderData>
