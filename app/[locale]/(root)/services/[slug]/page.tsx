import { notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"

import CTASection from "@/components/common/CTA"
import PageHeader from "@/components/common/Header/PageHeader"
import { getServiceDetails } from "@/lib/api/server/cms/service"
import { getLocalizedText } from "@/utils/language/localization"
import ServiceDetails from "@/components/Services/Details/ServiceDetails"

interface ServiceDetailsPageProps {
  params: Promise<{
    slug: string
  }>
}

const ServiceDetailsPage = async ({ params }: ServiceDetailsPageProps) => {
  const { slug } = await params
  const t = await getTranslations("services")

  const serviceDetailsRes = await getServiceDetails(slug)
  const service = serviceDetailsRes?.data

  if (!service) {
    notFound()
  }

  const [title, subtitle] = await Promise.all([
    getLocalizedText(service.title),
    getLocalizedText(service.subtitle),
  ])

  return (
    <section className="max-container space-y-5 py-5">
      <PageHeader
        title={title}
        description={subtitle}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), href: "/" },
          { label: t("breadcrumbs.services"), href: "/services" },
          { label: title },
        ]}
        align="left"
      />

      <ServiceDetails service={service} />

      <CTASection />
    </section>
  )
}

export default ServiceDetailsPage
