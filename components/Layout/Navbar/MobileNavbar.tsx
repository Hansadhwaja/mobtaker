"use client"

import { Menu } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState } from "react"

import BrandLogo from "@/components/common/Logo/BrandLogo"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { navItems } from "@/constants/Navbar"
import { Link } from "@/i18n/navigation"

const MobileNavbar = () => {
  const t = useTranslations("common.nav")
  const [open, setOpen] = useState(false)

  return (
    <div className="md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("menu")}
              className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            />
          }
        >
          <Menu className="size-5" />
        </SheetTrigger>

        <SheetContent
          side="right"
          className="border-border bg-background text-foreground"
        >
          <SheetHeader>
            <SheetTitle className="text-start">
              <BrandLogo isColoured />
            </SheetTitle>
          </SheetHeader>

          <nav aria-label={t("menu")} className="flex flex-col gap-2 px-4 py-6">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export default MobileNavbar
