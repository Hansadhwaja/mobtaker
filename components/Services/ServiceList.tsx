import ServiceCard from "./ServiceCard"
import { BusinessAreaCard } from "@/types/Services"
import { getLucideIcon } from "@/utils/icons"

interface Props {
  services: BusinessAreaCard[]
}

const ServiceList = ({ services }: Props) => {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = getLucideIcon(service.icon)

          return <ServiceCard key={service.id} Icon={Icon} service={service} />
        })}
      </div>
    </section>
  )
}

export default ServiceList
