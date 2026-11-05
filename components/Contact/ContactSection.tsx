import { CorporateOfficeSection } from "@/types"
import ContactDetailsSection from "./ContactDetailsSection"
import ContactMessageSection from "./ContactMessageSection"
interface Props {
  data: CorporateOfficeSection
}

const ContactSection = ({ data }: Props) => {
  return (
    <section className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6">
      <ContactMessageSection />
      <ContactDetailsSection data={data} />
    </section>
  )
}

export default ContactSection
