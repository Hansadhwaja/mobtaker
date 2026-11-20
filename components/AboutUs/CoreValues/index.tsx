import { CoreValuesSection as CoreValuesSectionType } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

import ValueCardList from "./ValueCardList"

interface Props {
  data: CoreValuesSectionType
}

const CoreValuesSection = async ({ data }: Props) => {
  const [tagline, title, description] = await Promise.all([
    getLocalizedText(data.tagline),
    getLocalizedText(data.title),
    getLocalizedText(data.description),
  ])

  return (
    <section className="relative overflow-hidden page-container">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-linear-to-b from-primary/4 to-transparent" />

      <div className="max-container">
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <span className="inline-flex items-center rounded-full border border-primary/15 bg-primary/[0.06] px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            {tagline}
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {title}
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>

        <ValueCardList values={data.values} />
      </div>
    </section>
  )
}

export default CoreValuesSection
