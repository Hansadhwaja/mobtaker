
"use client"

import { useTranslations } from "next-intl"

import LanguageSwitcher from "@/components/LanguageSwitcher"

const TopBanner = () => {
  const t = useTranslations("common.nav")

  return (
    <section className="border-b border-white/10 bg-[#35101b] text-white">
      <div className="max-container flex min-h-12 items-center justify-between gap-4 py-2">
        <p className="shrink-0 text-sm font-bold tracking-[0.12em] sm:text-base">
          MOBTAKER <span className="font-normal text-white/65">GROUP</span>
        </p>

        <p className="hidden text-center text-xs font-medium tracking-wide text-white/65 md:block">
          {t("tagline")}
        </p>

        <div className="shrink-0">
          <LanguageSwitcher />
        </div>
      </div>
    </section>
  )
}

export default TopBanner
