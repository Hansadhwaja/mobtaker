import { Clock } from "lucide-react"

import { CorporateOfficeSection } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  data: CorporateOfficeSection
}

const WorkingHours = async ({ data }: Props) => {
  const [label, value] = await Promise.all([
    getLocalizedText(data.workingHoursLabel),
    getLocalizedText(data.workingHoursValue),
  ])

  return (
    <div className="flex items-start gap-4">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Clock className="size-5" />
      </div>

      <div className="space-y-1">
        <h3 className="font-semibold">{label}</h3>
        <p className="text-sm leading-6 text-muted-foreground">{value}</p>
      </div>
    </div>
  )
}

export default WorkingHours