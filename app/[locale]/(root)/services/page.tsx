import PageHeader from "@/components/common/Header/PageHeader"
import ServiceSection from "@/components/Services"
import ServiceFeatures from "@/components/Services/ServiceFeatures"
import { getTranslations } from "next-intl/server"

const ServicePage = async () => {
  const t = await getTranslations("services")

  return (
    <section className="max-container space-y-5 py-5">
      <PageHeader
        title={t("title")}
        description={t("description")}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), href: "/" },
          { label: t("breadcrumbs.services") },
        ]}
        align="left"
      />

      <ServiceFeatures />
      <ServiceSection showAll />
    </section>
  )
}

export default ServicePage