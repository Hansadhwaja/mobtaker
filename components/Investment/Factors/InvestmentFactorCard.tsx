import { ShieldCheck } from "lucide-react"
import { InvestmentFactor } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  factor: InvestmentFactor
}

const InvestmentFactorCard = async ({ factor }: Props) => {
  const title = await getLocalizedText(factor.title)

  return (
    <article className="group rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:p-7">
      <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <ShieldCheck className="size-6" />
      </div>

      <h3 className="text-lg font-semibold tracking-tight text-foreground">
        {title}
      </h3>
    </article>
  )
}

export default InvestmentFactorCard
