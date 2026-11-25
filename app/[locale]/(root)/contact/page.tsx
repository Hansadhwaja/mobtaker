import PageHeader from "@/components/common/Header/PageHeader"
import ContactSection from "@/components/Contact/ContactSection"
import { getPageMetadata } from "@/config/metadata"
import { getContactCms } from "@/lib/api/server/cms/contact"
import { getLocalizedText } from "@/utils/language/localization"
import { getTranslations } from "next-intl/server"

export const generateMetadata = () => getPageMetadata("contact")

const ContactPage = async () => {
  const t = await getTranslations("contact")
  const contactDataRes = await getContactCms()
  const contactData = contactDataRes?.data

  const { headerSection, corporateOfficeSection } = contactData

  const [title, description, enquiryTitle, enquiryDescription] =
    await Promise.all([
      getLocalizedText(headerSection.title),
      getLocalizedText(headerSection.description),
      getLocalizedText(headerSection.enquiryTitle),
      getLocalizedText(headerSection.enquiryDescription),
    ])

  return (
    <section className="max-container space-y-5 py-5">
      <PageHeader
        title={title}
        description={description}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), href: "/" },
          { label: t("breadcrumbs.contact") },
        ]}
        align="left"
      />
      <ContactSection
        enquiryTitle={enquiryTitle}
        enquiryDescription={enquiryDescription}
        corporateData={corporateOfficeSection}
      />
    </section>
  )
}

export default ContactPage
