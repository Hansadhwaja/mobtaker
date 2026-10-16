import CoreValuesSection from "@/components/AboutUs/CoreValues"
import EvolutionSection from "@/components/AboutUs/EvolutionSection"
import HeritageSection from "@/components/AboutUs/HeritageSection"
import HistorySection from "@/components/AboutUs/HistorySection"
import ManagementSection from "@/components/AboutUs/Management/ManagementSection"
import ObjectivesSection from "@/components/AboutUs/ObjectivesSection"
import StatsList from "@/components/AboutUs/Stats/StatsList"
import CTASection from "@/components/Homepage/CTA"

const AboutUsPage = () => {
  return (
    <section className="max-container space-y-5 py-5">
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
