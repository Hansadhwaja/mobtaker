"use client"

import { useEffect, useState } from "react"

import TopBanner from "./TopBanner"
import DesktopNavigation from "./DesktopNavigation"

import { cn } from "@/lib/utils"

const TopBar = () => {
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

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <header>
      {/* Original header */}
      <div className="relative z-40">
        <TopBanner />
        <DesktopNavigation />
      </div>

      {/* Floating header */}
      <div
        className={cn(
          "fixed inset-x-0 top-0 z-50 shadow-sm transition-transform duration-300 ease-out",
          showHeader ? "translate-y-0" : "-translate-y-full"
        )}
      >
        <TopBanner />
        <DesktopNavigation />
      </div>
    </header>
  )
}

export default TopBar
