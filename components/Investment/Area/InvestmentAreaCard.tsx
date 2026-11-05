import { InvestmentSector } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  area: InvestmentSector
}

const InvestmentAreaCard = async ({ area }: Props) => {
  const [title, description] = await Promise.all([
    getLocalizedText(area.title),
    getLocalizedText(area.description),
  ])

  return (
    <article className="group flex h-full flex-col rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:p-7">
      <div className="mb-8 flex items-center justify-between">
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">
          {area.number}
        </span>
      </div>

      <div className="mt-auto space-y-3">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          {title}
        </h3>

        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
      </div>
    </article>
  )
}

export default InvestmentAreaCard
