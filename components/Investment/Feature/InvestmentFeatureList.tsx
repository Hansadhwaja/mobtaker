import { InvestmentDriver } from "@/types"
import InvestmentFeatureCard from "./InvestmentFeatureCard"

interface Props {
  features: InvestmentDriver[]
}

const InvestmentFeatureList = ({ features }: Props) => {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {features.map((feature) => (
        <InvestmentFeatureCard key={feature.id} feature={feature} />
      ))}
    </div>
  )
}

export default InvestmentFeatureList
