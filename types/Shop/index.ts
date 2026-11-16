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
  slug?: string
  image: string
  brand: LocalizedText
  name: LocalizedText
  description: LocalizedText
  badges: ProductBadge[]
  buttonText: LocalizedText
  buttonUrl: string
}

export interface ProductDetails extends Product {
  slug: string
  images: string[]
  productDescription: LocalizedText
  specifications: ProductSpecification[]
}

export type ProductDetailsApiResponse = ApiResponse<ProductDetails>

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