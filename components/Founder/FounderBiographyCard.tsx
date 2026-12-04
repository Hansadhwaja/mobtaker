import { FounderBiographySection } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  section: FounderBiographySection
}

const FounderBiographyCard = async ({ section }: Props) => {
  const [title, points] = await Promise.all([
    getLocalizedText(section.title),
    Promise.all(
      section.points.map(async (point, index) => ({
        id: point.id,
        index: index + 1,
        text: await getLocalizedText({
          en: point.en,
          ar: point.ar,
        }),
      }))
    ),
  ])

  return (
    <section className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:p-10">
      {/* Decorative accent */}
      <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary/20 via-primary to-primary/20" />

      {/* Background decoration */}
      <div className="pointer-events-none absolute -end-16 -top-16 size-48 rounded-full bg-primary/[0.04] blur-3xl" />

      {/* Header */}
      <div className="relative">

        <h3 className="max-w-xl text-2xl leading-tight font-semibold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h3>

        <div className="mt-5 h-px w-16 bg-primary/40" />
      </div>

      {/* Biography Timeline */}
      <div className="relative mt-8 space-y-4">
        {points.map((point) => (
          <div
            key={point.id}
            className="group relative flex items-start gap-4 rounded-xl border border-border/70 bg-background/50 p-4 transition-all duration-300 hover:border-primary/25 hover:bg-muted/40 sm:gap-5 sm:p-5"
          >
            {/* Number */}
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-sm font-semibold text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground sm:size-11">
              {String(point.index).padStart(2, "0")}
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1 pt-1">
              <p className="text-sm leading-7 font-medium text-foreground sm:text-base sm:leading-8">
                {point.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FounderBiographyCard
