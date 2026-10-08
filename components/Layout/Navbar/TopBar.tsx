"use client"

import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"

import { Link } from "@/i18n/navigation"

import TopBanner from "./TopBanner"
import { navItems } from "@/constants/Navbar"

const TopBar = () => {
  const t = useTranslations("common.nav")
  const [showNavbar, setShowNavbar] = useState(false)

  useEffect(() => {
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY <= 20) {
        setShowNavbar(false)
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up
        setShowNavbar(true)
      } else {
        // Scrolling down
        setShowNavbar(false)
      }

      lastScrollY = currentScrollY
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <header>
      {/* Normal page header */}
      <TopBanner />

      {/* Normal navbar position */}
      <nav className={`border-b bg-background transition-all duration-300`}>
        <div className="max-container py-4">
          <div className="flex items-center justify-center gap-6">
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
        </div>
      </nav>

      {/* Floating navbar when scrolling up */}
      <nav
        className={`fixed inset-x-0 top-0 z-50 border-b bg-background/95 backdrop-blur-md transition-transform duration-300 ease-out ${showNavbar ? "translate-y-0" : "-translate-y-full"} `}
      >
        <div className="max-container py-4">
          <div className="flex items-center justify-center gap-6">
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
        </div>
      </nav>
    </header>
  )
}

export default TopBar
