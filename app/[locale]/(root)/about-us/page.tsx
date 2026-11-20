import { getTranslations } from "next-intl/server"

import CoreValuesSection from "@/components/AboutUs/CoreValues"
import EvolutionSection from "@/components/AboutUs/EvolutionSection"
import HeritageSection from "@/components/AboutUs/HeritageSection"
import HistorySection from "@/components/AboutUs/History/HistorySection"
import ManagementSection from "@/components/AboutUs/Management/ManagementSection"
import ObjectivesSection from "@/components/AboutUs/Objectives/ObjectivesSection"
import StatsList from "@/components/AboutUs/Stats/StatsList"
import CTASection from "@/components/common/CTA"
import PageHeader from "@/components/common/Header/PageHeader"
import { getAboutCms } from "@/lib/api/server/cms/about"
import { getLocalizedText } from "@/utils/language/localization"
import { getPageMetadata } from "@/config/metadata"

export const generateMetadata = () => getPageMetadata("about")

const AboutUsPage = async () => {
  const t = await getTranslations("about")
  const aboutDataRes = await getAboutCms()
  const aboutData = aboutDataRes?.data

  const {
    headerSection,
    heritageSection,
    journeySection,
    impactSection,
    leadershipSection,
    managementSection,
    coreValuesSection,
    historySection,
    purposeSection,
  } = aboutData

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
          { label: t("breadcrumbs.aboutUs") },
        ]}
        align="left"
      />

      <HeritageSection data={heritageSection} />
      <EvolutionSection data={journeySection} />
      <StatsList data={impactSection} />
      <ManagementSection
        leader={leadershipSection}
        management={managementSection}
      />
      <CoreValuesSection data={coreValuesSection} />
      <HistorySection data={historySection} />
      <ObjectivesSection data={purposeSection} />
      <CTASection />
    </section>
  )
}

export default AboutUsPage
