import type { ApiResponse, LocalizedText } from "../common.types"

export interface ProductBadge {
  id: string
  en: string
  ar: string
}

export interface Product {
  id: string
  image: string
  brand: LocalizedText
  name: LocalizedText
  description: LocalizedText
  badges: ProductBadge[]
  buttonText: LocalizedText
  buttonUrl: string
}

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
