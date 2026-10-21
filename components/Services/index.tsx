"use client"

import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"

import { Button } from "@/components/ui/button"
import ServiceList from "./ServiceList"
import type { Service } from "@/types/Services"

interface ServiceSectionProps {
  showAll?: boolean
  limit?: number
}

const ServiceSection = ({
  showAll = false,
  limit = 3,
}: ServiceSectionProps) => {
  const t = useTranslations("services")

  const services = t.raw("list.items") as Service[]
  const visibleServices = showAll ? services : services.slice(0, limit)
  const hasMoreServices = services.length > limit

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="mb-8 flex flex-col items-center justify-center gap-3 text-center sm:mb-10">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {t("section.title")}
        </h2>

        <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          {t("section.description")}
        </p>
      </div>

      <ServiceList services={visibleServices} />

      {!showAll && hasMoreServices && (
        <div className="mt-8 flex justify-center">
          <Button
            nativeButton={false}
            render={<Link href="/services" />}
            variant="outline"
            className="rounded-full px-6"
          >
            {t("section.viewAll")}
          </Button>
        </div>
      )}
    </section>
  )
}

export default ServiceSection
