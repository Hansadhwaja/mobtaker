import {
  ShieldCheck,
  MapPin,
  Trees,
  TrendingUp,
  Landmark,
  Handshake,
} from "lucide-react"
import { InvestmentFactor } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  factor: InvestmentFactor
}

const iconMap = {
  Shield: ShieldCheck,
  MapPin,
  Trees,
  TrendingUp,
  Landmark,
  Handshake,
} as const

const InvestmentFactorCard = async ({ factor }: Props) => {
  const [title, description] = await Promise.all([
    getLocalizedText(factor.title),
    getLocalizedText(factor.description),
  ])

  const Icon = iconMap[factor.icon as keyof typeof iconMap] ?? ShieldCheck

  return (
    <article className="group rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:p-7">
      <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon aria-hidden="true" className="size-5" />
      </div>

      <h3 className="mb-3 text-lg font-semibold tracking-tight text-foreground">
        {title}
      </h3>

      <p className="text-sm leading-7 text-muted-foreground">{description}</p>
    </article>
  )
}

export default InvestmentFactorCard
