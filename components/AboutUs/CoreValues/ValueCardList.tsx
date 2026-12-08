import { getLucideIcon } from "@/utils/icons"

import ValueCard from "./ValueCard"
import { CoreValueItem } from "@/types"

interface Props {
  values: CoreValueItem[]
}

const ValueCardList = ({ values }: Props) => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {values.map((value, index) => {
        return <ValueCard key={value.id} value={value} index={index} />
      })}
    </div>
  )
}

export default ValueCardList
