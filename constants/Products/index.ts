import { Product } from "@/types/Product"

export const products: Product[] = [
  {
    id: "patientMonitor",
    slug: "patient-monitor",
    image: "/images/product/product-image-1.jpg",
    certificates: ["ce", "fda", "iso"],
  },
  {
    id: "ultrasoundSystem",
    slug: "ultrasound-system",
    image: "/images/product/product-image-1.jpg",
    certificates: ["ce", "iso"],
  },
  {
    id: "infusionPump",
    slug: "infusion-pump",
    image: "/images/product/product-image-1.jpg",
    certificates: ["ce", "fda"],
  },
  {
    id: "ecgMachine",
    slug: "ecg-machine",
    image: "/images/product/product-image-1.jpg",
    certificates: ["ce", "iso"],
  },
]
