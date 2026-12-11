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
  pricingType: string
  priceUsd: string
  manufacturer: string
  verificationRequired: boolean
  isPharmaceutical: boolean
  mohRegistrationNo: string
  genericName: string
  dosageForm: string
  dosageFormStrength: string
  warranty: string
  division: string

  buttonText: LocalizedText
  buttonUrl: string
}

// --------------------- FILTER TYPES ---------------------

export interface ProductFilterOption {
  value: string
  label: string
  labels: {
    en: string
    ar: string
  }
  count: number
}

export interface ProductManufacturerFilterOption extends ProductFilterOption {
  labelAr?: string
}

export interface ProductAvailableDivision {
  division: string
  count: number
}

export interface ProductAvailableCategory {
  category: string
  count: number
}

export interface ProductFilters {
  categories: ProductFilterOption[]
  productTypes: ProductFilterOption[]
  dosageForms: ProductFilterOption[]
  manufacturers: ProductManufacturerFilterOption[]
  divisions: ProductFilterOption[]
}

export interface ProductFilterTags {
  categoryTags: string[]
  productTypeTags: string[]
  dosageFormTags: string[]
  manufacturerTags: string[]
  divisionTags: string[]
}

// --------------------- PAGE TYPES ---------------------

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

  availableDivisions: ProductAvailableDivision[]
  availableCategories: ProductAvailableCategory[]

  filters: ProductFilters

  totalProducts: number
  filteredCount: number

  categoryTags: string[]
  productTypeTags: string[]
  dosageFormTags: string[]
  manufacturerTags: string[]
  divisionTags: string[]
}

// --------------------- API RESPONSE ---------------------

export type ProductDetailsApiResponse = ApiResponse<Product>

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

export type ShopSearchParams = {
  search?: string
  category?: string
  productType?: string
  dosageForm?: string
  manufacturer?: string
  division?: string
}
