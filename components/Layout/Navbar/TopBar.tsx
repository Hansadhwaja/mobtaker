"use client"

import { ReactNode, useEffect, useState } from "react"

import TopBanner from "./TopBanner"
import DesktopNavigation from "./DesktopNavigation"

import { cn } from "@/lib/utils"
import type { AuthUser } from "@/types"

interface Props {
  user: AuthUser | null
  logo: ReactNode
  colouredLogo: ReactNode
}

const TopBar = ({ user, logo,colouredLogo }: Props) => {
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
        <TopBanner user={user} logo={logo} colouredLogo={colouredLogo} />
        <DesktopNavigation user={user} />
      </div>

      {/* Floating header */}
      <div
        className={cn(
          "fixed inset-x-0 top-0 z-50 shadow-sm transition-transform duration-300 ease-out",
          showHeader ? "translate-y-0" : "-translate-y-full"
        )}
      >
        <TopBanner user={user} logo={logo} colouredLogo={colouredLogo}/>
        <DesktopNavigation user={user} />
      </div>
    </header>
  )
}

export default TopBar
