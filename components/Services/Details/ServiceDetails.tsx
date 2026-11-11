import { Service } from "@/types/Services"

import ServiceCtaBanner from "./ServiceCtaBanner"
import ServiceOverview from "./ServiceOverview"
import WhyChooseSection from "./WhyChooseSection"

interface Props {
  service: Service
}

const ServiceDetails = ({ service }: Props) => {
  return (
    <section className="space-y-16 py-10 md:space-y-20 md:py-16">
      <ServiceOverview overview={service.overview} />

      <WhyChooseSection
        section={service.whyChoose}
        title={service.title}
      />

      <ServiceCtaBanner banner={service.ctaBanner} />
    </section>
  )
}

export default ServiceDetails