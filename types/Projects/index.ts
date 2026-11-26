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

export type ProjectCategory = {
  tag: string
  category: LocalizedText
  count: number
}

export type ProjectActiveFilter = {
  category: string
  status: string | null
  isFiltered: boolean
}

export type ProjectsHeaderSection = {
  title: LocalizedText
  description: LocalizedText
  projects: Project[]
  allProjects: Project[]
  categories: ProjectCategory[]
  availableCategories: ProjectCategory[]
  categoryTags: string[]
  totalProjects: number
  filteredCount: number
  activeFilter: ProjectActiveFilter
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
  categories: ProjectCategory[]
  categoryTags: string[]
  totalProjects: number
  filteredCount: number
  activeCategory: string
  createdAt: string
  updatedAt: string
}

export type ProjectsResponse = ApiResponse<ProjectsData>