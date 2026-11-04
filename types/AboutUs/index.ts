import { ApiResponse, LocalizedText } from "../common.types"
import type { LucideIcon } from "lucide-react"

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

export type ImpactStat = {
  id: string
  number: string
  description: LocalizedText
}

export type ImpactSection = {
  tagline: LocalizedText
  title: LocalizedText
  stats: ImpactStat[]
}

export type Leader = {
  id: string
  name: LocalizedText
  role: LocalizedText
  image: string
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

export type CoreValue = {
  id: string
  number: string
  icon: string
  title: LocalizedText
  description: LocalizedText
}

export type CoreValuesSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  values: CoreValue[]
}

export type HistoryItem = {
  id: string
  number: string
  icon: string
  title: LocalizedText
  description: LocalizedText
}

export type HistorySection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  items: HistoryItem[]
}

export type Objective = {
  id: string
  number: string
  icon: string
  title: LocalizedText
}

export type AboutPurposeSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  highlightTitle: LocalizedText
  highlightDescription: LocalizedText
  highlightIcon: string
  objectivesTagline: LocalizedText
  objectivesTitle: LocalizedText
  objectives: Objective[]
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
  journeySection: JourneySection
  impactSection: ImpactSection
  leadershipSection: LeadershipSection
  managementSection: ManagementSection
  coreValuesSection: CoreValuesSection
  historySection: HistorySection
  purposeSection: AboutPurposeSection
  bannerSection: AboutBannerSection
  createdAt: string
  updatedAt: string
}

export type AboutUsResponse = ApiResponse<AboutUsData>
