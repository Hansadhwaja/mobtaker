import { InvestmentSectorsSection } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"
import InvestmentAreaCard from "./InvestmentAreaCard"

interface Props {
  data: InvestmentSectorsSection
}

const InvestmentAreas = async ({ data }: Props) => {
  const [tagline, title, description] = await Promise.all([
    getLocalizedText(data.tagline),
    getLocalizedText(data.title),
    getLocalizedText(data.description),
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
          {data.sectors.map((sector) => (
            <InvestmentAreaCard key={sector.id} area={sector} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default InvestmentAreas
