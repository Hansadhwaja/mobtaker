import { ImpactStat } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  stat: ImpactStat
}

const StatCard = async ({ stat }: Props) => {
  const [description] = await Promise.all([getLocalizedText(stat.description)])
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:p-8">
      <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />

      <h3 className="font-heading text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
        {stat.number}
      </h3>

      <div className="mt-5 h-px w-12 bg-border transition-all duration-300 group-hover:w-20 group-hover:bg-primary/60" />

      <p className="mt-5 max-w-xs text-sm leading-7 text-muted-foreground sm:text-base">
        {description}
      </p>
    </article>
  )
}

export default StatCard
