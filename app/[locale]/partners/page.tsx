import CTASection from "@/components/common/CTA"
import PageHeader from "@/components/common/Header/PageHeader"
import PartnersList from "@/components/Partners/PartnersList"
import { getTranslations } from "next-intl/server"

const PartnersPage = async () => {
  const t = await getTranslations("partners")

  return (
    <section className="max-container space-y-5 py-5">
      <PageHeader
        title={t("title")}
        description={t("description")}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), href: "/" },
          { label: t("breadcrumbs.partners") },
        ]}
        align="left"
      />

      <PartnersList />
      <CTASection />
    </section>
  )
}

export default PartnersPage
