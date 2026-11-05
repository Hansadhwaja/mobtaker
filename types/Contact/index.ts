import { ApiResponse, LocalizedText } from "../common.types"

export type ContactHeaderSection = {
  title: LocalizedText
  description: LocalizedText
  enquiryTitle: LocalizedText
  enquiryDescription: LocalizedText
}

export type CorporateOfficeSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  addressLabel: LocalizedText
  addressLine1: LocalizedText
  addressLine2: LocalizedText
  addressCityCountry: LocalizedText
  emailLabel: LocalizedText
  emailValue: string
  phoneLabel: LocalizedText
  phoneValue: string
  mapLocationUrl: string
  mapEmbedUrl: string
  mapButtonText: LocalizedText
}

export type ContactUsData = {
  _id: string
  headerSection: ContactHeaderSection
  corporateOfficeSection: CorporateOfficeSection
  createdAt: string
  updatedAt: string
}

export type ContactUsResponse = ApiResponse<ContactUsData>
