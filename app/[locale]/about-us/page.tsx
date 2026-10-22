import { getTranslations } from "next-intl/server"

import CoreValuesSection from "@/components/AboutUs/CoreValues"
import EvolutionSection from "@/components/AboutUs/EvolutionSection"
import HeritageSection from "@/components/AboutUs/HeritageSection"
import HistorySection from "@/components/AboutUs/HistorySection"
import ManagementSection from "@/components/AboutUs/Management/ManagementSection"
import ObjectivesSection from "@/components/AboutUs/ObjectivesSection"
import StatsList from "@/components/AboutUs/Stats/StatsList"
import CTASection from "@/components/common/CTA"
import PageHeader from "@/components/common/Header/PageHeader"

const AboutUsPage = async () => {
  const t = await getTranslations("about")

  return (
    <section className="max-container space-y-5 py-5">
      <PageHeader
        title={t("title")}
        description={t("description")}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), href: "/" },
          { label: t("breadcrumbs.aboutUs") },
        ]}
        align="left"
      />

      <HeritageSection />
      <EvolutionSection />
      <StatsList />
      <ManagementSection />
      <CoreValuesSection />
      <HistorySection />
      <ObjectivesSection />
      <CTASection />
    </section>
  )
}

export default AboutUsPage
