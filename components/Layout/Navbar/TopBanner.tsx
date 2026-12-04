"use client"

import { useTranslations } from "next-intl"
import { usePathname } from "@/i18n/navigation"

import LanguageSwitcher from "@/components/common/Language/LanguageSwitcher"
import { ModeToggle } from "@/components/common/Theme/ModeToggle"

import MobileNavbar from "./MobileNavbar"
import { navbarClasses } from "@/constants/Company"
import { cn } from "cn"
import { AuthUser } from "@/types"
import ProfileMenu from "@/components/Profile/ProfileMenu"
import { ReactNode } from "react"

interface Props {
  user: AuthUser | null
  logo: ReactNode
  colouredLogo:ReactNode
}

const TopBanner = ({ user, logo,colouredLogo }: Props) => {
  const t = useTranslations("common.nav")
  const pathname = usePathname()

  const isAttractive = pathname.startsWith("/attractive")

  const navbarClass = isAttractive ? navbarClasses.blue : navbarClasses.red

  return (
    <section className={cn("border-b border-white/10", navbarClass)}>
      <div className="max-container flex min-h-12 items-center justify-between gap-4 py-2">
        {logo}

        <p className="hidden text-center text-xs font-medium tracking-wide text-white/65 md:block">
          {t("tagline")}
        </p>

        <div className="flex shrink-0 items-center gap-2">
          <ModeToggle />
          <LanguageSwitcher />
          {user && <ProfileMenu user={user} />}
          <MobileNavbar user={user} colouredLogo={colouredLogo} />
        </div>
      </div>
    </section>
  )
}

export default TopBanner
