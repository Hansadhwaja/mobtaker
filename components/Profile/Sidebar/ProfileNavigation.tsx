"use client"

import { FileText, UserRound } from "lucide-react"
import { useTranslations } from "next-intl"

import { Link, usePathname } from "@/i18n/navigation"

const navigationItems = [
  {
    label: "profile",
    href: "/profile",
    icon: UserRound,
  },
  {
    label: "quoteRequests",
    href: "/profile/quote-requests",
    icon: FileText,
  },
] as const

interface Props {
  onNavigate?: () => void
}

const ProfileNavigation = ({ onNavigate }: Props) => {
  const t = useTranslations("profile.sidebar")
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/profile") return pathname === href

    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <nav className="space-y-1">
      {navigationItems.map((item) => {
        const Icon = item.icon
        const active = isActive(item.href)

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              active
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Icon className="size-4 shrink-0" />
            {t(item.label)}
          </Link>
        )
      })}
    </nav>
  )
}

export default ProfileNavigation
