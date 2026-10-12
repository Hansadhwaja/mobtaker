
"use client"

import { Check, Globe } from "lucide-react"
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

  const currentLanguage = languages.find(
    (language) => language.locale === locale
  ) ?? languages[0]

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
            className="h-9 gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground"
          />
        }
      >
        <Globe className="size-4 opacity-80" />
        <span>{currentLanguage.nativeLabel}</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-36">
        {languages.map((language) => (
          <DropdownMenuItem
            key={language.locale}
            onClick={() => changeLocale(language.locale)}
            className="flex cursor-pointer items-center justify-between gap-4"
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
