import ServiceSection from "@/components/Services"
import ServiceFeatures from "@/components/Services/ServiceFeatures"

const ServicePage = () => {
  return (
    <section className="max-container space-y-5 py-5">
      <ServiceFeatures />
      <ServiceSection showAll />
    </section>
  )
}

export default ServicePage
