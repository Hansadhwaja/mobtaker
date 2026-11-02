import PageHeader from "@/components/common/Header/PageHeader"
import ContactSection from "@/components/Contact/ContactSection"
import { getTranslations } from "next-intl/server"

const ContactPage = async () => {
  const t = await getTranslations("contact")

  return (
    <section className="max-container space-y-5 py-5">
      <PageHeader
        title={t("title")}
        description={t("description")}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), href: "/" },
          { label: t("breadcrumbs.contact") },
        ]}
        align="left"
      />
      <ContactSection />
    </section>
  )
}

export default ContactPage
