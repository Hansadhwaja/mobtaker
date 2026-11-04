import type { LucideIcon } from "lucide-react"

import type { CoreValue } from "@/types/AboutUs"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  value: CoreValue
  index: number
  Icon: LucideIcon
}

const ValueCard = async ({ value, index, Icon }: Props) => {
  const [title, description] = await Promise.all([
    getLocalizedText(value.title),
    getLocalizedText(value.description),
  ])

  return (
    <article className="group relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:p-7">
      <span className="absolute inset-e-5 top-5 text-xs font-semibold text-muted-foreground/50 tabular-nums">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="size-6" strokeWidth={1.8} />
      </div>

      <h3 className="text-lg font-semibold tracking-tight text-foreground">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        {description}
      </p>

      <div className="mt-6 h-0.5 w-10 rounded-full bg-primary/30 transition-all duration-300 group-hover:w-16 group-hover:bg-primary" />
    </article>
  )
}

export default ValueCard
