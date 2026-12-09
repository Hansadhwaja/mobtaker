import { getLocalizedText } from "@/utils/language/localization"
import type { LocalizedText } from "@/types"

interface Props {
  title: LocalizedText
  points: {
    id: string
    en: string
    ar: string
  }[]
}

const CompanyProfileListSection = async ({ title, points }: Props) => {
  const [localizedTitle, localizedPoints] = await Promise.all([
    getLocalizedText(title),
    Promise.all(points.map((point) => getLocalizedText(point))),
  ])

  return (
    <section className="page-container">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-primary" />

            <h2 className="font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {localizedTitle}
            </h2>

            <span className="h-px w-8 bg-primary" />
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {localizedPoints.map((point, index) => (
            <article
              key={points[index].id}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-8"
            >
              <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-primary/10 font-heading text-lg font-bold text-primary">
                {String(index + 1).padStart(2, "0")}
              </div>

              <p className="text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                {point}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CompanyProfileListSection
