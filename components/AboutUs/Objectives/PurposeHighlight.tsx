import type { LucideIcon } from "lucide-react"

interface Props {
  title: string
  description: string
  Icon: LucideIcon
}

const PurposeHighlight = ({ title, description, Icon }: Props) => {
  return (
    <div className="mt-8 flex items-start gap-4 rounded-xl border border-border/70 bg-card p-5">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="size-5" strokeWidth={1.8} />
      </div>

      <div>
        <h3 className="font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-sm leading-7 text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  )
}

export default PurposeHighlight
