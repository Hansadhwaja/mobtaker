import { ApiResponse, LocalizedText } from "../common.types"

export type Partner = {
  id: string
  logoUrl: string
  category: LocalizedText
  categoryTag: string
  name: LocalizedText
  description: LocalizedText
  websiteUrl: string
  linkText: LocalizedText
}

export type GroupedPartners = {
  category: LocalizedText
  categoryTag: string
  count: number
  partners: Partner[]
}

export type PartnersHeaderSection = {
  title: LocalizedText
  description: LocalizedText
  partners: Partner[]
  groupedPartners: GroupedPartners[]
  byCategory: Record<string, Partner[]>
  flatPartners: Partner[]
  totalPartners: number
  totalCategories: number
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
  __v: number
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
