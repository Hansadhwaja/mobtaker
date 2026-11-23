"use client"

import { ArrowUpRight, Menu } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState } from "react"

import BrandLogo from "@/components/common/Logo/BrandLogo"
import ServiceDropdown from "@/components/Services/ServiceDropdown"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { navItems } from "@/constants/Navbar"
import { Link, usePathname } from "@/i18n/navigation"
import { cn } from "@/lib/utils"
import { navbarClasses } from "@/constants/Company"
import { AuthUser } from "@/types"

interface Props {
  user: AuthUser | null
}

const MobileNavbar = ({ user }: Props) => {
  const t = useTranslations("common.nav")
  const pathname = usePathname()

  const isAttractive = pathname.startsWith("/attractive")

  const navbarClass = isAttractive ? navbarClasses.blue : navbarClasses.red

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
          className="flex w-[min(88vw,380px)] flex-col gap-0 border-border bg-background p-0 text-foreground"
        >
          <SheetHeader className="border-b border-border bg-muted/40 px-5 py-6">
            <SheetTitle className="text-start">
              <BrandLogo isColoured />
            </SheetTitle>

            <p className="mt-3 text-start text-sm leading-6 text-muted-foreground">
              {t("mobileDescription")}
            </p>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-4 py-6">
            <p className="mb-3 px-3 text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              {t("navigationLabel")}
            </p>

            <nav aria-label={t("menu")} className="flex flex-col gap-1.5">
              {navItems.map((item, index) => {
                const isServiceItem = item.key === "service"

                const active =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(`${item.href}/`))

                if (isServiceItem) {
                  return (
                    <div key={item.key} className="flex items-center gap-1.5">
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group flex min-h-12 flex-1 items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm font-medium transition-colors",
                          active
                            ? "border-primary/15 bg-primary/8 text-primary"
                            : "border-transparent text-foreground hover:border-border hover:bg-muted/70"
                        )}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span
                            className={cn(
                              "flex size-7 shrink-0 items-center justify-center rounded-md text-xs font-semibold",
                              active
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground group-hover:bg-background"
                            )}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span>{t(item.key)}</span>
                        </span>

                        <ArrowUpRight
                          className={cn(
                            "size-4 shrink-0 transition-transform rtl:-rotate-90",
                            active
                              ? "text-primary"
                              : "text-muted-foreground/60 group-hover:text-primary"
                          )}
                        />
                      </Link>

                      <ServiceDropdown
                        variant="mobile"
                        onNavigate={() => setOpen(false)}
                      />
                    </div>
                  )
                }

                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group flex min-h-12 items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm font-medium transition-colors",
                      active
                        ? "border-primary/15 bg-primary/8 text-primary"
                        : "border-transparent text-foreground hover:border-border hover:bg-muted/70"
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span
                        className={cn(
                          "flex size-7 shrink-0 items-center justify-center rounded-md text-xs font-semibold",
                          active
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground group-hover:bg-background"
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span>{t(item.key)}</span>
                    </span>

                    <ArrowUpRight
                      className={cn(
                        "size-4 shrink-0 transition-transform rtl:-rotate-90",
                        active
                          ? "text-primary"
                          : "text-muted-foreground/60 group-hover:text-primary"
                      )}
                    />
                  </Link>
                )
              })}
              {!user && (
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-border pt-5">
                  <Button
                    nativeButton={false}
                    render={
                      <Link href="/login" onClick={() => setOpen(false)} />
                    }
                    variant="outline"
                    className="w-full rounded-full"
                  >
                    {t("login")}
                  </Button>

                  <Button
                    nativeButton={false}
                    render={
                      <Link href="/register" onClick={() => setOpen(false)} />
                    }
                    className={cn("w-full rounded-full", navbarClass)}
                  >
                    {t("getStarted")}
                  </Button>
                </div>
              )}
            </nav>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export default MobileNavbar
