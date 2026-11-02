import CTASection from "@/components/common/CTA"
import PageHeader from "@/components/common/Header/PageHeader"
import ServiceDetails from "@/components/Services/ServiceDetails"
import { Service } from "@/types/Services"
import { getTranslations } from "next-intl/server"
import { notFound } from "next/navigation"

interface ServiceDetailsPageProps {
  params: Promise<{
    slug: string
  }>
}

const ServiceDetailsPage = async ({ params }: ServiceDetailsPageProps) => {
  const { slug } = await params
  const t = await getTranslations("services")

  const services = t.raw("list.items") as Service[]
  const service = services.find((item) => item.slug === slug)

  if (!service) {
    notFound()
  }

  return (
    <section className="max-container space-y-5 py-5">
      <PageHeader
        title={service.title}
        description={service.description}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), href: "/" },
          { label: t("breadcrumbs.services"), href: "/services" },
          { label: service.title },
        ]}
        align="left"
      />

      <ServiceDetails service={service} />

      <CTASection />
    </section>
  )
}

export default ServiceDetailsPage
