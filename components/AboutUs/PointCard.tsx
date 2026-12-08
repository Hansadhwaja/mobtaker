import { LocalizedText } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  index: number
  point: LocalizedText
}

const PointCard = async ({ index, point }: Props) => {
  const label = await getLocalizedText(point)
  return (
    <div className="group flex items-start gap-5 py-5 first:pt-0 last:pb-0">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/[0.04] text-sm font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        {String(index + 1).padStart(2, "0")}
      </div>

      <p className="flex-1 text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
        {label}
      </p>
    </div>
  )
}

export default PointCard
