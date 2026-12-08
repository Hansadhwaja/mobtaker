import { EnquiryType } from "@/schemas/contact"
import { ApiResponse, LocalizedText } from "../common.types"

export type ContactHeaderSection = {
  title: LocalizedText
  description: LocalizedText
  enquiryTitle: LocalizedText
  enquiryDescription: LocalizedText
}

export type ContactLocation = {
  id: string
  label: LocalizedText
  name: LocalizedText
  addressLine1: LocalizedText
  addressLine2: LocalizedText
  cityCountry: LocalizedText
  email: string
  emailLabel: LocalizedText
  phone: string
  phoneLabel: LocalizedText
  isPrimary: boolean
}

export type ContactSocialMedia = {
  facebook: string
  instagram: string
  linkedin: string
  twitter: string
  youtube: string
}

export type CorporateOfficeSection = {
  socialMedia: ContactSocialMedia

  websiteValue: string
  websiteLabel: LocalizedText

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

  locations: ContactLocation[]

  socialMediaLabel: LocalizedText
  socialMediaNotes: LocalizedText

  workingHoursLabel: LocalizedText
  workingHoursNotes: LocalizedText
  workingHoursValue: LocalizedText
  workingHoursList: LocalizedText[]
}

export type ContactUsData = {
  _id: string
  headerSection: ContactHeaderSection
  corporateOfficeSection: CorporateOfficeSection
  createdAt: string
  updatedAt: string
  __v: number
}

export type ContactUsResponse = ApiResponse<ContactUsData>

export type Enquiry = {
  fullName: string
  email: string
  company: string
  phone: string
  enquiryType: EnquiryType
  subject: string
  message: string
  status: "pending" | "responded" | "resolved"
  adminNotes: string
  source: string
  _id: string
  createdAt: string
  updatedAt: string
  __v: number
}

export type EnquiryResponse = ApiResponse<Enquiry>
