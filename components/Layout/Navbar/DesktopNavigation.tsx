"use client"

import { navItems } from "@/constants/Navbar"
import { Link, usePathname } from "@/i18n/navigation"
import { useTranslations } from "next-intl"
import { cn } from "@/lib/utils"

const DesktopNavigation = () => {
  const t = useTranslations("common.nav")
  const pathname = usePathname()

  return (
    <nav className="hidden border-b border-border bg-background md:block">
      <div className="max-container py-3 sm:py-4">
        <div className="flex items-center justify-center gap-6 lg:gap-8">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`))

            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative py-1 text-sm font-medium transition-colors duration-200",
                  "after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-center after:rounded-full after:bg-primary after:transition-transform after:duration-200",
                  isActive
                    ? "text-primary after:scale-x-100"
                    : "text-muted-foreground after:scale-x-0 hover:text-primary hover:after:scale-x-100"
                )}
              >
                {t(item.key)}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

export default DesktopNavigation
