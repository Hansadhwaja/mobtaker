import { getLocalizedText } from "@/utils/language/localization"
import StatCard from "./StatCard"
import { KeyFigureSection } from "@/types"

interface Props {
  data: KeyFigureSection
}

const StatsList = async ({ data }: Props) => {
  const [tagline, title, description] = await Promise.all([
    getLocalizedText(data.tagline),
    getLocalizedText(data.title),
    getLocalizedText(data.description),
  ])

  return (
    <section className="page-container">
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
          <p>{description}</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {data.figures.map((figure) => (
            <StatCard key={figure.id} figure={figure} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsList
