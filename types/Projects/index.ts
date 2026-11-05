import { ApiResponse, LocalizedText } from "../common.types"

export type ProjectStatusType = "completed" | "ongoing" | "planned"

export type Project = {
  id: string
  category: LocalizedText
  status: LocalizedText
  statusType: ProjectStatusType
  title: LocalizedText
  description: LocalizedText
  linkUrl: string
}

export type ProjectsHeaderSection = {
  title: LocalizedText
  description: LocalizedText
  projects: Project[]
}

export type ProjectsBannerSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  primaryButtonText: LocalizedText
  primaryButtonUrl: string
  secondaryButtonText: LocalizedText
  secondaryButtonUrl: string
}

export type ProjectsData = {
  _id: string
  headerSection: ProjectsHeaderSection
  bannerSection: ProjectsBannerSection
  createdAt: string
  updatedAt: string
}

export type ProjectsResponse = ApiResponse<ProjectsData>
