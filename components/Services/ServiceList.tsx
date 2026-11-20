import ServiceCard from "./ServiceCard"
import { BusinessAreaCard } from "@/types/Services"
import { getLucideIcon } from "@/utils/icons"

interface Props {
  services: BusinessAreaCard[]
}

const ServiceList = ({ services }: Props) => {
  return (
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => {
        const Icon = getLucideIcon(service.icon)

        return <ServiceCard key={service.id} Icon={Icon} service={service} />
      })}
    </section>
  )
}

export default ServiceList
