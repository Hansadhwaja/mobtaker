import { getTranslations } from "next-intl/server"
import InvestmentFeatureCard from "./InvestmentFeatureCard"

const InvestmentFeatureList = async () => {
  const t = await getTranslations("investment.features")

  const features = [
    {
      key: "economicGrowth",
      number: "01",
    },
    {
      key: "infrastructure",
      number: "02",
    },
    {
      key: "naturalResources",
      number: "03",
    },
    {
      key: "agriculture",
      number: "04",
    },
  ] as const

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {features.map((feature) => (
        <InvestmentFeatureCard
          key={feature.key}
          number={feature.number}
          title={t(`items.${feature.key}.title`)}
          description={t(`items.${feature.key}.description`)}
        />
      ))}
    </div>
  )
}

export default InvestmentFeatureList
