import { ApiResponse, LocalizedText } from "../common.types"
import { CompaniesSection } from "../Company"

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

export type KeyFigure = {
  id: string
  figure: string
  label: LocalizedText
}

export type KeyFigureSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  figures: KeyFigure[]
}

export type HomeCmsData = {
  _id: string
  hero: HeroSection
  trustedBrands: TrustedBrand[]
  aboutSectorsSection: AboutSectorsSection
  companiesSection: CompaniesSection
  purposeSection: PurposeSection
  keyFiguresSection: KeyFigureSection
  bannerSection: BannerSection
  createdAt: string
  updatedAt: string
}

export type HomeCmsResponse = ApiResponse<HomeCmsData>

