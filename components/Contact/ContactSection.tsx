import { CorporateOfficeSection } from "@/types"
import ContactDetailsSection from "./Details/ContactDetailsSection"
import ContactMessageSection from "./ContactMessageSection"
interface Props {
  corporateData: CorporateOfficeSection
  enquiryDescription: string
  enquiryTitle: string
}

const ContactSection = ({
  corporateData,
  enquiryDescription,
  enquiryTitle,
}: Props) => {
  return (
    <section className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6">
      <ContactMessageSection
        enquiryTitle={enquiryTitle}
        enquiryDescription={enquiryDescription}
      />
      <ContactDetailsSection data={corporateData} />
    </section>
  )
}

export default ContactSection
