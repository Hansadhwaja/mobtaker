import type { LucideIcon } from "lucide-react"

interface ObjectiveCardData {
  id: string
  number: string
  title: string
  Icon: LucideIcon
}

interface Props {
  objective: ObjectiveCardData
  index: number
}

const ObjectiveCard = ({ objective, index }: Props) => {
  const Icon = objective.Icon

  return (
    <article className="group flex items-start gap-4 rounded-xl border border-border/60 bg-background p-4 transition-all duration-300 hover:border-primary/30 hover:bg-primary/[0.03] sm:p-5">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="size-5" strokeWidth={1.8} />
      </div>

      <div className="min-w-0 flex-1 pt-0.5">
        <h4 className="leading-6 font-semibold text-foreground">
          {objective.title}
        </h4>
      </div>

      <span className="pt-1 text-xs font-semibold text-muted-foreground/50 tabular-nums">
        {objective.number || String(index + 1).padStart(2, "0")}
      </span>
    </article>
  )
}

export default ObjectiveCard
