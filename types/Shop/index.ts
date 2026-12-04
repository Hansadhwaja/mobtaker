import type { ApiResponse, LocalizedText } from "../common.types"

export interface ProductBadge {
  id: string
  en: string
  ar: string
}

export interface ProductSpecification {
  id: string
  label: LocalizedText
  value: LocalizedText
}

export interface Product {
  id: string
  slug: string
  image: string
  images: string[]
  brand: LocalizedText
  name: LocalizedText
  description: LocalizedText
  productDescription: LocalizedText
  specifications: ProductSpecification[]
  badges: ProductBadge[]

  categories: string[]
  category: string
  countryOfOrigin: string
  certifications: string[]
  productType: string
  priceUsd: string
  verificationRequired: boolean
  isPharmaceutical:boolean
  mohRegistrationNo: string
  genericName: string
  dosageFormStrength: string
  warranty: string
  division: string

  buttonText: LocalizedText
  buttonUrl: string
}

export type ProductDetailsApiResponse = ApiResponse<Product>

export interface ProductsHeaderSection {
  title: LocalizedText
  description: LocalizedText
  products: Product[]
}

export interface ProductsPageData {
  _id: string
  headerSection: ProductsHeaderSection
  createdAt: string
  updatedAt: string
}

export type ProductsApiResponse = ApiResponse<ProductsPageData>

export interface ProductsSectionType {
  title: LocalizedText
  description: LocalizedText
  products: Product[]
  viewAllButtonText: LocalizedText
  viewAllButtonUrl: string
}

//Quote
export interface Quote {
  productName: string
  productId: string
  fullName: string
  companyName: string
  businessEmail: string
  phoneNumber: string
  quantity: number
  additionalRequirements: string
  status: "pending" | "approved" | "rejected"
  adminNotes: string
  source: "website"
  _id: string
  createdAt: string
  updatedAt: string
  __v: number
}

export interface QuoteResponse {
  success: boolean
  message: string
  data: Quote
}
