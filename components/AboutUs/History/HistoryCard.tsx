import type { LucideIcon } from "lucide-react"

interface HistoryCardData {
  id: string
  number: string
  title: string
  description: string
  icon: LucideIcon
}

interface Props {
  item: HistoryCardData
}

const HistoryCard = ({ item }: Props) => {
  const Icon = item.icon

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:p-8 lg:p-10">
      <div className="absolute -end-12 -top-12 size-40 rounded-full bg-primary/[0.04] transition-transform duration-500 group-hover:scale-125" />

      <div className="relative">
        <div className="mb-7 flex items-center justify-between">
          <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
            <Icon className="size-6" strokeWidth={1.8} />
          </div>

          <span className="text-sm font-semibold text-muted-foreground/50 tabular-nums">
            {item.number}
          </span>
        </div>

        <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          {item.title}
        </h3>

        <div className="my-5 h-0.5 w-12 rounded-full bg-primary/40 transition-all duration-300 group-hover:w-20 group-hover:bg-primary" />

        <p className="text-sm leading-8 text-muted-foreground sm:text-base">
          {item.description}
        </p>
      </div>
    </article>
  )
}

export default HistoryCard
