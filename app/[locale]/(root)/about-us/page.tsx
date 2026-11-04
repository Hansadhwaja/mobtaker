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
import { getAboutCms } from "@/lib/api/cms/about"
import { getLocalizedText } from "@/utils/language/localization"

const AboutUsPage = async () => {
  const t = await getTranslations("about")
  const aboutDataRes = await getAboutCms()
  const aboutData = aboutDataRes?.data

  const [title, description] = await Promise.all([
    getLocalizedText(aboutData.headerSection.title),
    getLocalizedText(aboutData.headerSection.description),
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

      <HeritageSection data={aboutData.heritageSection} />
      <EvolutionSection data={aboutData.journeySection} />
      <StatsList data={aboutData.impactSection} />
      <ManagementSection
        leader={aboutData.leadershipSection}
        management={aboutData.managementSection}
      />
      <CoreValuesSection data={aboutData.coreValuesSection} />
      <HistorySection data={aboutData.historySection} />
      <ObjectivesSection data={aboutData.purposeSection} />
      <CTASection data={aboutData.bannerSection} />
    </section>
  )
}

export default AboutUsPage
