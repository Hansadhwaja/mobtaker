import ContactDetailsSection from "./ContactDetailsSection"
import ContactMessageSection from "./ContactMessageSection"

const ContactSection = () => {
  return (
    <section className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6">
      <ContactMessageSection />
      <ContactDetailsSection />
    </section>
  )
}

export default ContactSection
