import { ApiResponse, LocalizedText } from "../common.types"

export type Founder = {
  name: LocalizedText
  description: LocalizedText
  image: string
}

export type HeroSection = {
  mainTitle: LocalizedText
  headingTag: LocalizedText
  description: LocalizedText
  founder: Founder
}

export type TrustedBrand = {
  name: string
  logoUrl: string
  websiteUrl: string
}

export type Sector = {
  id: string
  title: LocalizedText
}

export type AboutSectorsSection = {
  image: string
  title: LocalizedText
  description: LocalizedText
  location: LocalizedText
  sectors: Sector[]
}

export type CompanyType = {
  id: string
  name: LocalizedText
  description: LocalizedText
  logoUrl: string
  websiteUrl: string
  color: "red" | "blue"
}

export type CompaniesSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  companies: CompanyType[]
}

export type PurposeTag = {
  id: string
  title: LocalizedText
  description: LocalizedText
}

export type PurposeSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  image: string
  tags: PurposeTag[]
}

export type BannerSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  primaryButtonText: LocalizedText
  primaryButtonUrl: string
  secondaryButtonText: LocalizedText
  secondaryButtonUrl: string
}

export type HomeCmsData = {
  _id: string
  hero: HeroSection
  trustedBrands: TrustedBrand[]
  aboutSectorsSection: AboutSectorsSection
  companiesSection: CompaniesSection
  purposeSection: PurposeSection
  bannerSection: BannerSection
  createdAt: string
  updatedAt: string
}

export type HomeCmsResponse = ApiResponse<HomeCmsData>
