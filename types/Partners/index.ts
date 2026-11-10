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

export interface Brand {
  id: string
  name: string
  logoUrl: string
  websiteUrl: string
  order: number
}
export interface TrustedBrandsSection {
  _id: string
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  brands: Brand[]
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface TrustedBrandsResponse {
  success: boolean
  data: TrustedBrandsSection
}
