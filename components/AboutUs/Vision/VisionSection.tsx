import { Eye } from "lucide-react"

import { VisionSection as VisionSectionType } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"
import PointCard from "../PointCard"

interface Props {
  data: VisionSectionType
}

const VisionSection = async ({ data }: Props) => {
  const title = await getLocalizedText(data.title)

  return (
    <section className="space-y-8">
      {/* Section Heading */}
      <div className="flex items-center gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Eye className="size-6" />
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

export default VisionSection
