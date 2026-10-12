
"use client"

import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"

import { navItems } from "@/constants/Navbar"
import { Link } from "@/i18n/navigation"

import MobileNavbar from "./MobileNavbar"
import TopBanner from "./TopBanner"

const TopBar = () => {
  const t = useTranslations("common.nav")
  const [showHeader, setShowHeader] = useState(false)

  useEffect(() => {
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY <= 20) {
        setShowHeader(false)
      } else if (currentScrollY < lastScrollY) {
        setShowHeader(true)
      } else if (currentScrollY > lastScrollY) {
        setShowHeader(false)
      }

      lastScrollY = currentScrollY
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header>
      {/* Original header */}
      <div className="relative z-40">
        <TopBanner />

        <nav className="border-b bg-background">
          <div className="max-container py-3 sm:py-4">
            <div className="flex items-center justify-between">
              <Link
                href="/"
                className="text-base font-bold tracking-tight md:hidden"
              >
                Mobtaker
              </Link>

              {/* Desktop navigation */}
              <div className="hidden w-full items-center justify-center gap-6 md:flex lg:gap-8">
                {navItems.map((item) => (
                  <Link
                    key={item.key}
                    href={item.href}
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t(item.key)}
                  </Link>
                ))}
              </div>

              <MobileNavbar />
            </div>
          </div>
        </nav>
      </div>

      {/* Floating header: banner and navbar move together */}
      <div
        className={`fixed inset-x-0 top-0 z-50 shadow-sm transition-transform duration-300 ease-out ${
          showHeader ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <TopBanner />

        <nav className="border-b bg-background/95 backdrop-blur-md">
          <div className="max-container py-3 sm:py-4">
            <div className="flex items-center justify-between">
              <Link
                href="/"
                className="text-base font-bold tracking-tight md:hidden"
              >
                Mobtaker
              </Link>

              <div className="hidden w-full items-center justify-center gap-6 md:flex lg:gap-8">
                {navItems.map((item) => (
                  <Link
                    key={item.key}
                    href={item.href}
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t(item.key)}
                  </Link>
                ))}
              </div>

              <MobileNavbar />
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default TopBar
