import { CorporateOfficeSection } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

import ContactLocations from "./ContactLocations"
import WorkingHours from "./WorkingHours"
import SocialMedia from "./SocialMedia"
import ContactMap from "./ContactMap"
import WebsiteData from "./WebsiteData"

interface Props {
  data: CorporateOfficeSection
}

const ContactDetailsSection = async ({ data }: Props) => {
  const [tagline, title, description] = await Promise.all([
    getLocalizedText(data.tagline),
    getLocalizedText(data.title),
    getLocalizedText(data.description),
  ])

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <p className="text-sm font-medium tracking-widest text-primary uppercase">
          {tagline}
        </p>

        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          {title}
        </h2>

        <p className="text-sm leading-6 text-muted-foreground">{description}</p>
      </div>

      {/* Contact Information */}
      <div className="space-y-6 rounded-xl border bg-card p-5 md:p-6">
        <ContactLocations data={data} />

        <div className="border-t" />

        <WorkingHours data={data} />
        <WebsiteData data={data} />
        <SocialMedia data={data} />
      </div>

      {/* Map */}
      <ContactMap data={data} />
    </section>
  )
}

export default ContactDetailsSection
