import CTASection from "@/components/common/CTA"
import PageHeader from "@/components/common/Header/PageHeader"
import InvestmentAreas from "@/components/Investment/Area/InvestmentAreas"
import InvestmentDetails from "@/components/Investment/Details/InvestmentDetails"
import InvestmentFactorsSection from "@/components/Investment/Factors/InvestmentFactorsSection"
import InvestmentFeaturesSection from "@/components/Investment/Feature/InvestmentFeaturesSection"
import { getInvestmentCms } from "@/lib/api/server/cms/investment"
import { getLocalizedText } from "@/utils/language/localization"
import { getTranslations } from "next-intl/server"
import { getPageMetadata } from "@/config/metadata"

export const generateMetadata = () => getPageMetadata("investment")

const InvestmentPage = async () => {
  const t = await getTranslations("investment")
  const investmentDataRes = await getInvestmentCms()
  const investmentData = investmentDataRes?.data

  const {
    headerSection,
    environmentSection,
    driversSection,
    missionSection,
    sectorsSection,
  } = investmentData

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
          { label: t("breadcrumbs.investment") },
        ]}
        align="left"
      />
      <InvestmentDetails data={missionSection} />
      <InvestmentFeaturesSection data={driversSection} />
      <InvestmentAreas data={sectorsSection} />
      <InvestmentFactorsSection data={environmentSection} />
      <CTASection />
    </section>
  )
}

export default InvestmentPage
