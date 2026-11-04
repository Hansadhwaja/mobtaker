import { ImpactSection } from "@/types/AboutUs"
import { getLocalizedText } from "@/utils/language/localization"

import StatCard from "./StatCard"

interface Props {
  data: ImpactSection
}

const StatsList = async ({ data }: Props) => {
  const [tagline, title, stats] = await Promise.all([
    getLocalizedText(data.tagline),
    getLocalizedText(data.title),
    Promise.all(
      data.stats.map(async (stat) => ({
        id: stat.id,
        value: stat.number,
        label: await getLocalizedText(stat.description),
      }))
    ),
  ])

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl sm:mb-14">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase sm:text-sm">
              {tagline}
            </p>
          </div>

          <h2 className="font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {title}
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {stats.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsList
