import { ApiResponse, LocalizedText } from "../common.types"

export type Partner = {
  id: string
  logoUrl: string
  category: LocalizedText
  name: LocalizedText
  description: LocalizedText
  websiteUrl: string
  linkText: LocalizedText
}

export type PartnersHeaderSection = {
  title: LocalizedText
  description: LocalizedText
  partners: Partner[]
}

export type PartnersBannerSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  primaryButtonText: LocalizedText
  primaryButtonUrl: string
  secondaryButtonText: LocalizedText
  secondaryButtonUrl: string
}

export type PartnersData = {
  _id: string
  headerSection: PartnersHeaderSection
  bannerSection: PartnersBannerSection
  createdAt: string
  updatedAt: string
}

export type PartnersResponse = ApiResponse<PartnersData>
