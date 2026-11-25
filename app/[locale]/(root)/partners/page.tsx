import CTASection from "@/components/common/CTA"
import PageHeader from "@/components/common/Header/PageHeader"
import PartnersList from "@/components/Partners/PartnersList"
import { getPartnersCms } from "@/lib/api/server/cms/partners"
import { getLocalizedText } from "@/utils/language/localization"
import { getTranslations } from "next-intl/server"
import { getPageMetadata } from "@/config/metadata"

export const generateMetadata = () => getPageMetadata("partners")

const PartnersPage = async () => {
  const t = await getTranslations("partners")
  const partnersDataRes = await getPartnersCms()
  const partnersData = partnersDataRes?.data

  const { headerSection } = partnersData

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
          { label: t("breadcrumbs.partners") },
        ]}
        align="left"
      />

      <PartnersList groups={headerSection.groupedPartners} />
      <CTASection />
    </section>
  )
}

export default PartnersPage
