import { ApiResponse, LocalizedText } from "../common.types"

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
