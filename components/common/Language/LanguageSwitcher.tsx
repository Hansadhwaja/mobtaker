"use client"

import { Check, ChevronDown, Globe } from "lucide-react"
import { useLocale } from "next-intl"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { usePathname, useRouter } from "@/i18n/navigation"

const languages = [
  { locale: "en", label: "English", nativeLabel: "English" },
  { locale: "ar", label: "Arabic", nativeLabel: "العربية" },
] as const

const LanguageSwitcher = () => {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const currentLanguage =
    languages.find((language) => language.locale === locale) ?? languages[0]

  const changeLocale = (nextLocale: "en" | "ar") => {
    if (nextLocale === locale) return

    router.replace(pathname, { locale: nextLocale })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="sm"
            aria-label="Change language"
            className="h-10 gap-2 rounded-full border border-border px-3"
          />
        }
      >
        <Globe className="size-4" />

        <span className="text-sm font-medium">
          {currentLanguage.locale.toUpperCase()}
        </span>

        <ChevronDown className="size-3.5" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="min-w-40 rounded-xl p-1.5"
      >
        {languages.map((language) => (
          <DropdownMenuItem
            key={language.locale}
            onClick={() => changeLocale(language.locale)}
            className="flex cursor-pointer items-center justify-between gap-4 rounded-lg py-2.5 focus:bg-primary/10 focus:text-primary"
          >
            <span>{language.nativeLabel}</span>

            {locale === language.locale && (
              <Check className="size-4 text-primary" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default LanguageSwitcher
