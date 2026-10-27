import { ArrowUpRight } from "lucide-react"

interface InvestmentAreaCardProps {
  number: string
  title: string
  description: string
}

const InvestmentAreaCard = ({
  number,
  title,
  description,
}: InvestmentAreaCardProps) => {
  return (
    <article className="group flex h-full flex-col rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:p-7">
      <div className="mb-8 flex items-center justify-between">
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">
          {number}
        </span>

        <ArrowUpRight
          aria-hidden="true"
          className="size-5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
        />
      </div>

      <div className="mt-auto space-y-3">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          {title}
        </h3>

        <p className="text-sm leading-7 text-muted-foreground">
          {description}
        </p>
      </div>
    </article>
  )
}

export default InvestmentAreaCard