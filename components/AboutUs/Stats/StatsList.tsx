import { getTranslations } from "next-intl/server"

import StatCard from "./StatCard"
import { Stat } from "@/types/AboutUs"

const StatsList = async () => {
  const t = await getTranslations("about.stats")

  const stats: Stat[] = [
    {
      value: "20+",
      label: t("items.awards"),
    },
    {
      value: "500+",
      label: t("items.customers"),
    },
    {
      value: "140+",
      label: t("items.projects"),
    },
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl sm:mb-14">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase sm:text-sm">
              {t("eyebrow")}
            </p>
          </div>

          <h2 className="font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {t("title")}
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsList