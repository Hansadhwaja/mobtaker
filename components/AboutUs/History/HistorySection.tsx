import type { HistorySection as HistorySectionType } from "@/types"
import { getLucideIcon } from "@/utils/icons"
import { getLocalizedText } from "@/utils/language/localization"

import HistoryCard from "./HistoryCard"

interface Props {
  data: HistorySectionType
}

const HistorySection = async ({ data }: Props) => {
  const [tagline, title, description, items] = await Promise.all([
    getLocalizedText(data.tagline),
    getLocalizedText(data.title),
    getLocalizedText(data.description),
    Promise.all(
      data.items.map(async (item) => ({
        id: item.id,
        number: item.number,
        title: await getLocalizedText(item.title),
        description: await getLocalizedText(item.description),
        icon: getLucideIcon(item.icon),
      }))
    ),
  ])

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="inline-flex rounded-full border border-primary/15 bg-primary/[0.06] px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            {tagline}
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((item) => (
            <HistoryCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default HistorySection