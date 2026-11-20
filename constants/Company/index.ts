import type { Company } from "@/types/Company"

export const colorClasses: Record<Company["baseColor"], string> = {
  red: "bg-primary/10 text-primary",
  blue: "bg-blue-800/10 text-blue-900",
}

export const primaryTextClasses: Record<Company["baseColor"], string> = {
  red: "text-primary",
  blue: "text-blue-800",
}

export const primaryButtonClasses: Record<Company["baseColor"], string> = {
  red: "bg-primary text-white hover:bg-primary hover:text-white",
  blue: "bg-blue-800 text-white hover:bg-blue-900 hover:text-white",
}

export const navbarClasses: Record<Company["baseColor"], string> = {
  red: "bg-primary text-primary-foreground",
  blue: "bg-blue-800 hover:bg-blue-900 text-white",
}
