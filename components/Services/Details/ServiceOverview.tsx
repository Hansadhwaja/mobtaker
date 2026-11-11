import { ServiceOverview as ServiceOverviewType } from "@/types/Services"
import { getLocalizedText } from "@/utils/language/localization"
import ServiceDetailsFeatures from "./ServiceDetailsFeatures"

interface Props {
  overview: ServiceOverviewType
}

const ServiceOverview = async ({ overview }: Props) => {
  const [badge, heading, paragraphs] = await Promise.all([
    getLocalizedText(overview.badge),
    getLocalizedText(overview.heading),
    Promise.all(overview.paragraphs.map(getLocalizedText)),
  ])

  return (
    <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="space-y-5">
        <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
          {badge}
        </p>

        <h2 className="text-3xl leading-tight font-bold tracking-tight text-foreground sm:text-4xl">
          {heading}
        </h2>

        <div className="space-y-4">
          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <ServiceDetailsFeatures
        title={overview.keyFeaturesTitle}
        features={overview.keyFeatures}
      />
    </div>
  )
}

export default ServiceOverview
