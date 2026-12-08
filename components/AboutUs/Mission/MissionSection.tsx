import { Target } from "lucide-react"

import { MissionSection as MissionSectionType } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"
import PointCard from "../PointCard"

interface Props {
  data: MissionSectionType
}

const MissionSection = async ({ data }: Props) => {
  const title = await getLocalizedText(data.title)

  return (
    <section className="space-y-8">
      {/* Section Heading */}
      <div className="flex items-center gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Target className="size-6" />
        </div>

        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            {title}
          </h2>
        </div>
      </div>

      {/* Mission Points */}
      <div className="space-y-0">
        {data.points.map((point, index) => (
          <PointCard key={point.id} point={point} index={index} />
        ))}
      </div>
    </section>
  )
}

export default MissionSection
