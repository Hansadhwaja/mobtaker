import { getTranslations } from "next-intl/server"
import InvestmentFeatureList from "./InvestmentFeatureList"

const InvestmentFeaturesSection = async () => {
  const t = await getTranslations("investment.features")

  return (
    <section className="py-12 md:py-20">
      <div className="space-y-10">
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
            {t("eyebrow")}
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {t("title")}
          </h2>

          <p className="text-sm leading-7 text-muted-foreground sm:text-base">
            {t("description")}
          </p>
        </div>

        <InvestmentFeatureList />
      </div>
    </section>
  )
}

export default InvestmentFeaturesSection
