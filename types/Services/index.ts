import { ApiResponse, LocalizedText } from "../common.types"

export interface ServiceFeature {
  id: string
  icon: string
  title: LocalizedText
  description: LocalizedText
}

export interface WhyChooseItem {
  id: string
  icon: string
  text: LocalizedText
}

export interface ServiceOverview {
  badge: LocalizedText
  heading: LocalizedText
  paragraphs: LocalizedText[]
  keyFeaturesTitle: LocalizedText
  keyFeatures: ServiceFeature[]
}

export interface WhyChooseSection {
  badge: LocalizedText
  heading: LocalizedText
  items: WhyChooseItem[]
}

export interface CtaBanner {
  heading: LocalizedText
  description: LocalizedText
  buttonText: LocalizedText
  buttonLink: string
}

export interface Service {
  _id: string
  slug: string
  title: LocalizedText
  subtitle: LocalizedText
  icon: string
  order: number
  isActive: boolean
  overview: ServiceOverview
  whyChoose: WhyChooseSection
  ctaBanner: CtaBanner
  __v: number
  createdAt: string
  updatedAt: string
}

export type ServiceResponse = ApiResponse<Service>

export type ServicesResponse = ApiResponse<Service[]> & {
  count: number
}

//Services CMS

export type HeaderSection = {
  title: LocalizedText
  description: LocalizedText
  cards: ServiceCard[]
}

export type ServiceCard = {
  id: string
  icon: string
  title: LocalizedText
  description: LocalizedText
}

export type BusinessAreaCard = ServiceCard & {
  linkUrl: string
}
export type BusinessAreasSection = {
  title: LocalizedText
  description: LocalizedText
  cards: BusinessAreaCard[]
}

export type ServicesPageData = {
  headerSection: HeaderSection
  businessAreasSection: BusinessAreasSection
  _id: string
  createdAt: string
  updatedAt: string
  __v: number
}

export type ServicesPageResponse = ApiResponse<ServicesPageData>
