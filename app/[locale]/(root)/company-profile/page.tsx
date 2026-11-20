import CTASection from "@/components/common/CTA"
import PageHeader from "@/components/common/Header/PageHeader"
import WhatGuidesUsSection from "@/components/CompanyProfile/WhatGuidesUsSection"
import WhoWeAreSection from "@/components/CompanyProfile/WhoWeAreSection"
import { getPageMetadata } from "@/config/metadata"
import { getCompanyCms } from "@/lib/api/server/cms/company"
import { getLocalizedText } from "@/utils/language/localization"
import { getTranslations } from "next-intl/server"

export const generateMetadata = () => getPageMetadata("companyProfile")

const CompanyProfilePage = async () => {
  const t = await getTranslations("companyProfile")
  const companyProfileDataRes = await getCompanyCms()
  const companyProfileData = companyProfileDataRes?.data

  const { headerSection, whoWeAreSection, whatGuidesUsSection } =
    companyProfileData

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
          { label: t("breadcrumbs.companyProfile") },
        ]}
        align="left"
      />

      <WhoWeAreSection data={whoWeAreSection} />
      <WhatGuidesUsSection data={whatGuidesUsSection} />
      <CTASection />
    </section>
  )
}

export default CompanyProfilePage
