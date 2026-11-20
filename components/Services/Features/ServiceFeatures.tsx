import { ServiceCard } from "@/types"
import ServiceFeatureCard from "./ServiceFeatureCard"
import { getLucideIcon } from "@/utils/icons"

interface Props {
  features: ServiceCard[]
}

const ServiceFeatures = ({ features }: Props) => {
  return (
    <section className="page-container">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => {
          const Icon = getLucideIcon(feature.icon)
          return <ServiceFeatureCard key={feature.id} feature={feature} Icon={Icon} />
        })}
      </div>
    </section>
  )
}

export default ServiceFeatures
