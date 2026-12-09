import CTASection from "@/components/common/CTA"
import PageHeader from "@/components/common/Header/PageHeader"
import CompanyProfileDownloadBox from "@/components/CompanyProfile/CompanyProfileDownloadBox"
import CompanyProfileListSection from "@/components/CompanyProfile/CompanyProfileListSection"
import GroupStructureSection from "@/components/CompanyProfile/GroupStructureSection"
import { getPageMetadata } from "@/config/metadata"
import { getCompanyCms } from "@/lib/api/server/cms/company"
import { getLocalizedText } from "@/utils/language/localization"
import { getTranslations } from "next-intl/server"

export const generateMetadata = () => getPageMetadata("companyProfile")

const CompanyProfilePage = async () => {
  const t = await getTranslations("companyProfile")
  const companyProfileDataRes = await getCompanyCms()
  const companyProfileData = companyProfileDataRes?.data

  const {
    headerSection,
    groupStructureSection,
    capabilitiesSection,
    achievementsSection,
    accreditationsSection,
    downloadBox,
  } = companyProfileData

  const [title, description] = await Promise.all([
    getLocalizedText(headerSection.title),
    getLocalizedText(headerSection.description),
  ])

  const sections = [
    capabilitiesSection,
    achievementsSection,
    accreditationsSection,
  ]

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

      <GroupStructureSection data={groupStructureSection} />

      {sections.map((section) => (
        <CompanyProfileListSection
          key={section.title.en}
          title={section.title}
          points={section.points}
        />
      ))}

      <CompanyProfileDownloadBox data={downloadBox} />

      <CTASection />
    </section>
  )
}

export default CompanyProfilePage
