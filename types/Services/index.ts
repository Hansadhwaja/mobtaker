export type ServiceFeature = {
  title: string
  description: string
}

export type ServiceDetails = {
  eyebrow: string
  heading: string
  intro: string
  overview: string[]
  featuresTitle: string
  features: ServiceFeature[]
  benefitsTitle: string
  benefits: string[]
  ctaTitle: string
  ctaDescription: string
}

export type Service = {
  slug: string
  title: string
  description: string
  details: ServiceDetails
}
