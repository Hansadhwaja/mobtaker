import { getTranslations } from "next-intl/server"

import CoreValuesSection from "@/components/AboutUs/CoreValues"
import EvolutionSection from "@/components/AboutUs/EvolutionSection"
import HeritageSection from "@/components/AboutUs/HeritageSection"
import ManagementSection from "@/components/AboutUs/Management/ManagementSection"
import CTASection from "@/components/common/CTA"
import PageHeader from "@/components/common/Header/PageHeader"
import { getAboutCms } from "@/lib/api/server/cms/about"
import { getLocalizedText } from "@/utils/language/localization"
import { getPageMetadata } from "@/config/metadata"
import VisionSection from "@/components/AboutUs/Vision/VisionSection"
import MissionSection from "@/components/AboutUs/Mission/MissionSection"

export const generateMetadata = () => getPageMetadata("about")

const AboutUsPage = async () => {
  const t = await getTranslations("about")
  const aboutDataRes = await getAboutCms()
  const aboutData = aboutDataRes?.data

  const {
    headerSection,
    heritageSection,
    visionSection,
    missionSection,
    valuesSection,
    journeySection,
    leadershipSection,
    managementSection,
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

      <div className="grid items-start gap-10 md:grid-cols-2 md:gap-8">
        <VisionSection data={visionSection} />

        <MissionSection data={missionSection} />
      </div>

      <CoreValuesSection data={valuesSection} />
      <EvolutionSection data={journeySection} />

      <ManagementSection
        leader={leadershipSection}
        management={managementSection}
      />
      <CTASection />
    </section>
  )
}

export default AboutUsPage
