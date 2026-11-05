import { InvestmentDriver } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface InvestmentFeatureCardProps {
  feature: InvestmentDriver
}

const InvestmentFeatureCard = async ({
  feature,
}: InvestmentFeatureCardProps) => {
  const [title, description] = await Promise.all([
    getLocalizedText(feature.title),
    getLocalizedText(feature.description),
  ])

  return (
    <article className="group h-full rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:p-7">
      <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        {feature.number}
      </div>

      <div className="space-y-3">
        <h3 className="text-lg leading-snug font-semibold tracking-tight text-foreground">
          {title}
        </h3>

        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
      </div>
    </article>
  )
}

export default InvestmentFeatureCard
