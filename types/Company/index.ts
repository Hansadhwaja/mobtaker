import { ApiResponse, BaseColor, LocalizedText } from "../common.types"

// company profile

export type CompanyProfileHeaderSection = {
  title: LocalizedText
  description: LocalizedText
}

export type CompanyProfileEntity = {
  id: string
  entity: LocalizedText
  location: LocalizedText
  role: LocalizedText
}

export type GroupStructureSection = {
  title: LocalizedText
  entities: CompanyProfileEntity[]
}

export type CompanyProfilePoint = {
  id: string
  en: string
  ar: string
}

export type CompanyProfileListSectionType = {
  title: LocalizedText
  points: CompanyProfilePoint[]
}

export type CapabilitiesSection = CompanyProfileListSectionType
export type AchievementsSection = CompanyProfileListSectionType
export type AccreditationsSection = CompanyProfileListSectionType

export type CompanyProfileDownloadBox = {
  title: LocalizedText
  description: LocalizedText
  buttonText: LocalizedText
  pdfUrl: string
  pdfName: string
}

export type CompanyProfileData = {
  _id: string
  headerSection: CompanyProfileHeaderSection
  groupStructureSection: GroupStructureSection
  capabilitiesSection: CapabilitiesSection
  achievementsSection: AchievementsSection
  accreditationsSection: AccreditationsSection
  downloadBox: CompanyProfileDownloadBox
  createdAt: string
  updatedAt: string
  __v: number
}

export type CompanyProfileResponse = ApiResponse<CompanyProfileData>

//companies

export type CompanyType = {
  id: string
  name: LocalizedText
  description: LocalizedText
  logoUrl: string
  websiteUrl: string
  color: BaseColor
}

export type CompaniesSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  companies: CompanyType[]
}

export type CompaniesResponse = ApiResponse<CompaniesSection>

//Static Data Type
export interface CompanyMember {
  id: string
  image: string
}

export interface Company {
  id: "projectsInnovator" | "attractive" | "medicsInnovator"
  logo: string
  horizontalLogo: string
  heroImg: string
  aboutImg: string
  baseColor: "red" | "blue"
  link: string
  members: CompanyMember[]
}

//Parent Company

export type WebsiteInfoType = {
  _id: string
  websiteName: LocalizedText
  logo: string
  image: string
  shortDescription: LocalizedText
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type WebsiteInfoResponse = ApiResponse<WebsiteInfoType>
