export type Certificate = "ce" | "fda" | "iso"

export interface Product {
  id: string
  slug: string
  image: string
  certificates: Certificate[]
}
