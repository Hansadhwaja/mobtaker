import CTASection from "@/components/common/CTA"
import PageHeader from "@/components/common/Header/PageHeader"
import InvestmentAreas from "@/components/Investment/Area/InvestmentAreas"
import InvestmentDetails from "@/components/Investment/Details/InvestmentDetails"
import InvestmentFactorsSection from "@/components/Investment/Factors/InvestmentFactorsSection"
import InvestmentFeaturesSection from "@/components/Investment/Feature/InvestmentFeaturesSection"
import { getTranslations } from "next-intl/server"

const InvestmentPage = async () => {
  const t = await getTranslations("investment")

  return (
    <section className="max-container space-y-5 py-5">
      <PageHeader
        title={t("title")}
        description={t("description")}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), href: "/" },
          { label: t("breadcrumbs.investment") },
        ]}
        align="left"
      />
      <InvestmentDetails />
      <InvestmentFeaturesSection />
      <InvestmentAreas />
      <InvestmentFactorsSection />
      <CTASection />
    </section>
  )
}

export default InvestmentPage
