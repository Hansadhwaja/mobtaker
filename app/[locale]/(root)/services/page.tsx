import PageHeader from "@/components/common/Header/PageHeader"
import ServiceSection from "@/components/Services"
import { getServices } from "@/lib/api/server/cms/service"
import { getLocalizedText } from "@/utils/language/localization"
import { getTranslations } from "next-intl/server"
import { getPageMetadata } from "@/config/metadata"

export const generateMetadata = () => getPageMetadata("services")

const ServicePage = async () => {
  const t = await getTranslations("services")
  const servicesRes = await getServices()


  const [title, description] = await Promise.all([
    getLocalizedText(servicesRes.title),
    getLocalizedText(servicesRes.description),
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
      <ServiceSection data={servicesRes} showAll isServicePage />
    </section>
  )
}

export default ServicePage
