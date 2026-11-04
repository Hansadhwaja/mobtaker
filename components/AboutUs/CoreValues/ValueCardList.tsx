import type { CoreValue } from "@/types/AboutUs"
import { getLucideIcon } from "@/utils/icons"

import ValueCard from "./ValueCard"

interface Props {
  values: CoreValue[]
}

const ValueCardList = ({ values }: Props) => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {values.map((value, index) => {
        const Icon = getLucideIcon(value.icon)

        return (
          <ValueCard key={value.id} value={value} index={index} Icon={Icon} />
        )
      })}
    </div>
  )
}

export default ValueCardList
