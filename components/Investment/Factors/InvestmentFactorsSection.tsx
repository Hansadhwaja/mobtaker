import { InvestmentEnvironmentSection } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"
import InvestmentFactorCard from "./InvestmentFactorCard"

interface Props {
  data: InvestmentEnvironmentSection
}

const InvestmentFactorsSection = async ({ data }: Props) => {
  const [tagline, title, description, foundationTitle, foundationDescription] =
    await Promise.all([
      getLocalizedText(data.tagline),
      getLocalizedText(data.title),
      getLocalizedText(data.description),
      getLocalizedText(data.foundationBox.title),
      getLocalizedText(data.foundationBox.description),
    ])

  return (
    <section className="page-container">
      <div className="space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
            {tagline}
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {title}
          </h2>

          <p className="text-sm leading-7 text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.factors.map((factor) => (
            <InvestmentFactorCard key={factor.id} factor={factor} />
          ))}
        </div>

        <div className="rounded-2xl border bg-muted/30 p-6 sm:p-8 lg:p-10">
          <div className="max-w-4xl space-y-4">
            <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {foundationTitle}
            </h3>

            <p className="text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {foundationDescription}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default InvestmentFactorsSection