import { ApiResponse, LocalizedText } from "../common.types"

export type InvestmentHeaderSection = {
  title: LocalizedText
  description: LocalizedText
}

export type InvestmentMissionSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  image: string
}

export type InvestmentDriver = {
  id: string
  number: string
  title: LocalizedText
  description: LocalizedText
}

export type InvestmentDriversSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  drivers: InvestmentDriver[]
}

export type InvestmentSector = {
  id: string
  number: string
  title: LocalizedText
  description: LocalizedText
  linkUrl: string
}

export type InvestmentSectorsSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  sectors: InvestmentSector[]
}

export type InvestmentFoundationBox = {
  title: LocalizedText
  description: LocalizedText
}

export type InvestmentFactor = {
  id: string
  icon: string
  title: LocalizedText
  description: LocalizedText
}

export type InvestmentEnvironmentSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  factors: InvestmentFactor[]
  foundationBox: InvestmentFoundationBox
}

export type InvestmentBannerSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  primaryButtonText: LocalizedText
  primaryButtonUrl: string
  secondaryButtonText: LocalizedText
  secondaryButtonUrl: string
}

export type InvestmentData = {
  _id: string
  headerSection: InvestmentHeaderSection
  missionSection: InvestmentMissionSection
  driversSection: InvestmentDriversSection
  sectorsSection: InvestmentSectorsSection
  environmentSection: InvestmentEnvironmentSection
  bannerSection: InvestmentBannerSection
  createdAt: string
  updatedAt: string
}

export type InvestmentResponse = ApiResponse<InvestmentData>
