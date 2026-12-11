import { ApiResponse, LocalizedText } from "../common.types"

export type AboutHeaderSection = {
  title: LocalizedText
  description: LocalizedText
}

export type HeritageSectionType = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  image: string
  badgeYear: string
  badgeText: LocalizedText
}

export type VisionPoint = {
  id: string
  en: string
  ar: string
}

export type VisionSection = {
  title: LocalizedText
  points: VisionPoint[]
}

export type MissionPoint = {
  id: string
  en: string
  ar: string
}

export type MissionSection = {
  title: LocalizedText
  points: MissionPoint[]
}

export type CoreValueItem = {
  id: string
  value: LocalizedText
  description: LocalizedText
}

export type ValuesSection = {
  title: LocalizedText
  items: CoreValueItem[]
}

export type JourneyItem = {
  id: string
  number: string
  title: LocalizedText
  description: LocalizedText
}

export type JourneySection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  items: JourneyItem[]
}

export type LeaderPoint = {
  _id: string
  id: string
  en: string
  ar: string
}

export type Leader = {
  id: string
  name: LocalizedText
  role: LocalizedText
  image: string
  points: LeaderPoint[]
}

export type LeadershipSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  leaders: Leader[]
}

export type ManagementMember = {
  id: string
  name: LocalizedText
  role: LocalizedText
  specification: LocalizedText
  image: string
}

export type ManagementDivision = {
  id: string
  badge: string
  companyName: LocalizedText
  description: LocalizedText
  linkText: LocalizedText
  linkUrl: string
  logoUrl: string
  members: ManagementMember[]
}

export type ManagementSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  divisions: ManagementDivision[]
}

export type AboutBannerSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  primaryButtonText: LocalizedText
  primaryButtonUrl: string
  secondaryButtonText: LocalizedText
  secondaryButtonUrl: string
}

export type AboutUsData = {
  _id: string
  headerSection: AboutHeaderSection
  heritageSection: HeritageSectionType
  visionSection: VisionSection
  missionSection: MissionSection
  valuesSection: ValuesSection
  journeySection: JourneySection
  leadershipSection: LeadershipSection
  managementSection: ManagementSection
  bannerSection: AboutBannerSection
  createdAt: string
  updatedAt: string
  __v: number
}

export type AboutUsResponse = ApiResponse<AboutUsData>
