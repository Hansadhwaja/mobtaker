"use client"

import { ChevronDown } from "lucide-react"
import { useTranslations } from "next-intl"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Link, usePathname } from "@/i18n/navigation"
import { cn } from "@/lib/utils"
import { Service } from "@/types/Services"

type ServiceDropdownProps = {
  variant?: "desktop" | "mobile"
  onNavigate?: () => void
}

const ServiceDropdown = ({
  variant = "desktop",
  onNavigate,
}: ServiceDropdownProps) => {
  const t = useTranslations("services")
  const services = t.raw("list.items") as Service[]
  const pathname = usePathname()

  const isMobile = variant === "mobile"

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant={isMobile ? "outline" : "ghost"}
            size="icon"
            aria-label={t("title")}
            className={cn(
              "shrink-0",
              isMobile
                ? "size-12 rounded-lg"
                : "size-7 text-muted-foreground hover:text-primary"
            )}
          />
        }
      >
        <ChevronDown className="size-4" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align={isMobile ? "end" : "start"}
        sideOffset={8}
        className={cn(
          "overflow-y-auto",
          isMobile
            ? "max-h-[min(60vh,420px)] w-[min(75vw,280px)]"
            : "max-h-[420px] w-[min(90vw,600px)] sm:grid sm:grid-cols-2 lg:grid-cols-3"
        )}
      >
        {services.map((service) => {
          const href = `/services/${service.slug}`
          const active = pathname === href

          return (
            <DropdownMenuItem
              key={service.slug}
              render={
                <Link href={href} onClick={onNavigate} className="w-full" />
              }
              className={cn(
                "cursor-pointer py-2.5",
                active && "bg-accent font-medium text-accent-foreground"
              )}
            >
              {service.title}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default ServiceDropdown
