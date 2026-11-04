import { JourneySection } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  data: JourneySection
}

const EvolutionSection = async ({ data }: Props) => {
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
      }))
    ),
  ])

  return (
    <section className="bg-muted/30 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase sm:text-sm">
              {tagline}
            </p>
            <span className="h-px w-8 bg-primary" />
          </div>

          <h2 className="font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {title}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            {description}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
          {items.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
            >
              <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-primary/10 font-heading text-lg font-bold text-primary">
                {item.number}
              </div>

              <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
                {item.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EvolutionSection
