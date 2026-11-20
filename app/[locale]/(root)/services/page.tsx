import PageHeader from "@/components/common/Header/PageHeader"
import ServiceSection from "@/components/Services"
import ServiceFeatures from "@/components/Services/Features/ServiceFeatures"
import { getServiceCms } from "@/lib/api/server/cms/service"
import { getLocalizedText } from "@/utils/language/localization"
import { getTranslations } from "next-intl/server"
import { getPageMetadata } from "@/config/metadata"

export const generateMetadata = () => getPageMetadata("services")

const ServicePage = async () => {
  const t = await getTranslations("services")
  const serviceCmsRes = await getServiceCms()
  const serviceCmsData = serviceCmsRes?.data

  const { headerSection, businessAreasSection } = serviceCmsData

  const [title, description] = await Promise.all([
    getLocalizedText(headerSection.title),
    getLocalizedText(headerSection.description),
  ])

  return (
    <section className="max-container space-y-5 py-5">
      <PageHeader
        title={title}
        description={description}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), href: "/" },
          { label: t("breadcrumbs.services") },
        ]}
        align="left"
      />

      <ServiceFeatures features={headerSection.cards} />
      <ServiceSection data={businessAreasSection} showAll />
    </section>
  )
}

export default ServicePage
