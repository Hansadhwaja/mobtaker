import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"

import CTASection from "@/components/common/CTA"
import PageHeader from "@/components/common/Header/PageHeader"
import ServiceDetails from "@/components/Services/Details/ServiceDetails"
import { getServiceDetails } from "@/lib/api/server/cms/service"
import { getLocalizedText } from "@/utils/language/localization"

interface ServiceDetailsPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({
  params,
}: ServiceDetailsPageProps): Promise<Metadata> {
  const { slug } = await params
  const serviceDetailsRes = await getServiceDetails(slug)
  const service = serviceDetailsRes?.data

  if (!service) {
    return {
      title: "Service Not Found",
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  const [title, description] = await Promise.all([
    getLocalizedText(service.title),
    getLocalizedText(service.subtitle),
  ])

  return {
    title,
    description,
    openGraph: {
      type: "website",
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  }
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
