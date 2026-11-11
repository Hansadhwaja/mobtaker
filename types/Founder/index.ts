import { ApiResponse, LocalizedText } from "../common.types"

export interface FounderProfile {
  image: string
  role: LocalizedText
  name: LocalizedText
  subtitle: LocalizedText
}

export interface FounderCompany {
  id: string
  numberBadge: string
  name: LocalizedText
  description: LocalizedText
  linkUrl: string
  order: number
  isActive: boolean
}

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

export interface FounderCommitmentCard {
  label: LocalizedText
  title: LocalizedText
  description: LocalizedText
  linkUrl: string
}

export interface FounderShowcaseSection {
  image: string
  label: LocalizedText
  title: LocalizedText
  commitmentCard: FounderCommitmentCard
  bottomTagline: LocalizedText
}

export interface FounderData {
  _id: string
  founderProfile: FounderProfile
  messageSection: FounderMessageSection
  showcaseSection: FounderShowcaseSection
  isActive: boolean
  createdAt: string
  updatedAt: string
  __v: number
}

export type FounderResponse = ApiResponse<FounderData>
