import { Link } from "@/i18n/navigation"

import { Button } from "@/components/ui/button"
import ServiceList from "./ServiceList"
import type { ServicesResponse } from "@/types/Services"
import { getTranslations } from "next-intl/server"
import { getLocalizedText } from "@/utils/language/localization"

interface ServiceSectionProps {
  showAll?: boolean
  limit?: number
  data: ServicesResponse
  isServicePage?: boolean
}

const ServiceSection = async ({
  data,
  showAll = false,
  limit = 3,
  isServicePage = false,
}: ServiceSectionProps) => {
  const t = await getTranslations("services")

  const [title, description] = await Promise.all([
    getLocalizedText(data.title),
    getLocalizedText(data.description),
  ])

  const services = data.services ?? []
  const visibleServices = showAll ? services : services.slice(0, limit)
  const hasMoreServices = services.length > limit

  return (
    <section className="page-container">
      {!isServicePage && (
        <div className="mb-8 flex flex-col items-center justify-center gap-3 text-center sm:mb-10">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>

          <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            {description}
          </p>
        </div>
      )}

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
