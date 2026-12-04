import { ApiResponse, BaseColor, LocalizedText } from "../common.types"

//company profile

export type CompanyProfileHeaderSection = {
  title: LocalizedText
  description: LocalizedText
}

export type CompanyProfileCard = {
  id: string
  icon: string
  title: LocalizedText
  description: LocalizedText
}

export type WhoWeAreSection = {
  tagline: LocalizedText
  title: LocalizedText
  description1: LocalizedText
  description2: LocalizedText
  cards: CompanyProfileCard[]
}

export type CompanyProfilePrinciple = {
  id: string
  en: string
  ar: string
}

export type CompanyProfileDownloadBox = {
  title: LocalizedText
  description: LocalizedText
  buttonText: LocalizedText
  pdfUrl: string
  pdfName: string
}

export type WhatGuidesUsSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  principles: CompanyProfilePrinciple[]
  downloadBox: CompanyProfileDownloadBox
}

export type CompanyProfileData = {
  _id: string
  headerSection: CompanyProfileHeaderSection
  whoWeAreSection: WhoWeAreSection
  whatGuidesUsSection: WhatGuidesUsSection
  createdAt: string
  updatedAt: string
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
