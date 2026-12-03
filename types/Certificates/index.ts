import { ApiResponse, LocalizedText } from "../common.types"

export type Certificate = {
  id: string
  certificate: LocalizedText
  holder: LocalizedText
  number: string
  scope: LocalizedText
  issued: LocalizedText
  expires: LocalizedText
  imageUrl: string
  pdfUrl: string
  order: number
  isActive: boolean
}

export type CertificatesSection = {
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  certificates: Certificate[]
  isActive: boolean
}

export type CertificatesCmsData = {
  _id: string
  tagline: LocalizedText
  title: LocalizedText
  description: LocalizedText
  certificates: Certificate[]
  isActive: boolean
  createdAt: string
  updatedAt: string
  __v: number
}

export type CertificatesCmsResponse = ApiResponse<CertificatesCmsData>