"use client"

import { useLocale } from "next-intl"

import { cn } from "@/lib/utils"
import { usePathname, useRouter } from "@/i18n/navigation"

const LanguageSwitcher = () => {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const isArabic = locale === "ar"

  const changeLocale = () => {
    router.replace(pathname, {
      locale: isArabic ? "en" : "ar",
    })
  }

  return (
    <button
      type="button"
      onClick={changeLocale}
      dir="ltr"
      aria-label={`Switch to ${isArabic ? "English" : "Arabic"}`}
      className="relative flex h-9 w-[72px] items-center rounded-full border border-primary-foreground/20 bg-primary-foreground/10 p-1 backdrop-blur-sm transition-colors hover:bg-primary-foreground/15"
    >
      {/* Sliding indicator */}
      <span
        className={cn(
          "absolute top-1 size-7 rounded-full bg-background shadow-sm transition-transform duration-300 ease-out",
          isArabic ? "translate-x-9" : "translate-x-0"
        )}
      />

      {/* English */}
      <span
        className={cn(
          "relative z-10 flex w-1/2 items-center justify-center text-[11px] font-semibold transition-colors",
          !isArabic ? "text-foreground" : "text-primary-foreground/60"
        )}
      >
        EN
      </span>

      {/* Arabic */}
      <span
        className={cn(
          "relative z-10 flex w-1/2 items-center justify-center text-[11px] font-semibold transition-colors",
          isArabic ? "text-foreground" : "text-primary-foreground/60"
        )}
      >
        AR
      </span>
    </button>
  )
}

export default LanguageSwitcher
