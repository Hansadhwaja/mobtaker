import { LucideIcon } from "lucide-react"

export type Stat = {
  label: string
  value: string
}

export type CoreValue = {
  key:
    | "relationships"
    | "service"
    | "partnership"
    | "diversity"
    | "opportunity"
    | "authenticity"
  icon: LucideIcon
  label: string
  description: string
}
