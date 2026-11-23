"use client"

import { useTranslations } from "next-intl"

import ServiceDropdown from "@/components/Services/ServiceDropdown"
import { Button } from "@/components/ui/button"
import { navItems } from "@/constants/Navbar"
import { Link, usePathname } from "@/i18n/navigation"
import { cn } from "@/lib/utils"
import { navbarClasses } from "@/constants/Company"
import type { AuthUser } from "@/types"

interface DesktopNavigationProps {
  user: AuthUser | null
}

const DesktopNavigation = ({ user }: DesktopNavigationProps) => {
  const t = useTranslations("common.nav")
  const pathname = usePathname()

  const isAttractive = pathname.startsWith("/attractive")
  const navbarClass = isAttractive ? navbarClasses.blue : navbarClasses.red

  return (
    <nav className="hidden border-b border-border bg-background md:block">
      <div className="max-container flex items-center justify-between gap-6 py-3 sm:py-4">
        <div className="flex flex-1 items-center justify-center gap-6 lg:gap-8">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`))

            return (
              <div key={item.key} className="flex items-center gap-1">
                <Link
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

                {item.key === "service" && (
                  <ServiceDropdown variant="desktop" />
                )}
              </div>
            )
          })}
        </div>

        {/* Authentication Actions */}
        <div className="flex shrink-0 items-center gap-2">
          {!user && (
            <>
              <Button
                nativeButton={false}
                render={<Link href="/login" />}
                variant="ghost"
                size="sm"
                className="h-10 rounded-full px-3"
              >
                {t("login")}
              </Button>

              <Button
                nativeButton={false}
                render={<Link href="/register" />}
                size="sm"
                className={cn("h-10 rounded-full px-3", navbarClass)}
              >
                {t("getStarted")}
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default DesktopNavigation
