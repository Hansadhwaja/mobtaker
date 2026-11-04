import * as LucideIcons from "lucide-react"
import type { LucideIcon } from "lucide-react"

export const getLucideIcon = (name: string): LucideIcon => {
  const icon = (LucideIcons as Record<string, unknown>)[name]

  if (icon) {
    return icon as LucideIcon
  }

  console.warn(`Lucide icon not found: ${name}`)

  return LucideIcons.CircleHelp
}
