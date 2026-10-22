export type PartnerTranslationKey =
  "microsoft" | "google" | "aws" | "ibm" | "adobe" | "nvidia"

export type Partner = {
  id: number
  translationKey: PartnerTranslationKey
  logo: string
  website: string
}

export type PartnerCardType = {
  id: number
  name: string
  category: string
  description: string
  logo: string
  website: string
}