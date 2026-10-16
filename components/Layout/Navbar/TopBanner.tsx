"use client"

import { useTranslations } from "next-intl"

import LanguageSwitcher from "@/components/LanguageSwitcher"
import BrandLogo from "@/components/common/Logo/BrandLogo"

import MobileNavbar from "./MobileNavbar"

const TopBanner = () => {
  const t = useTranslations("common.nav")

  return (
    <section className="border-b border-primary-foreground/10 bg-primary text-primary-foreground">
      <div className="max-container flex min-h-12 items-center justify-between gap-4 py-2">
        <BrandLogo />

        <p className="hidden text-center text-xs font-medium tracking-wide text-primary-foreground/65 md:block">
          {t("tagline")}
        </p>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher />
          <MobileNavbar />
        </div>
      </div>
    </section>
  )
}

export default TopBanner
