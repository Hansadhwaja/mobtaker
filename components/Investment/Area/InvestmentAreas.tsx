import { getTranslations } from "next-intl/server"
import InvestmentAreaCard from "./InvestmentAreaCard"

const InvestmentAreas = async () => {
  const t = await getTranslations("investment.areas")

  const investmentAreas = [
    { key: "industry", number: "01" },
    { key: "realEstate", number: "02" },
    { key: "agriculture", number: "03" },
    { key: "energy", number: "04" },
    { key: "technology", number: "05" },
    { key: "infrastructure", number: "06" },
  ] as const

  return (
    <section className="py-12 md:py-20">
      <div className="space-y-10">
        <div className="max-w-3xl space-y-4">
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

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {investmentAreas.map((area) => (
            <InvestmentAreaCard
              key={area.key}
              number={area.number}
              title={t(`items.${area.key}.title`)}
              description={t(`items.${area.key}.description`)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default InvestmentAreas
