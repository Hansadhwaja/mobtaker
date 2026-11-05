import { Mail, MapPin, Phone } from "lucide-react"

import { CorporateOfficeSection } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  data: CorporateOfficeSection
}

const ContactDetailsSection = async ({ data }: Props) => {
  const [
    tagline,
    title,
    description,
    addressLabel,
    addressLine1,
    addressLine2,
    addressCityCountry,
    emailLabel,
    phoneLabel,
  ] = await Promise.all([
    getLocalizedText(data.tagline),
    getLocalizedText(data.title),
    getLocalizedText(data.description),
    getLocalizedText(data.addressLabel),
    getLocalizedText(data.addressLine1),
    getLocalizedText(data.addressLine2),
    getLocalizedText(data.addressCityCountry),
    getLocalizedText(data.emailLabel),
    getLocalizedText(data.phoneLabel),
  ])

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium tracking-widest text-primary uppercase">
          {tagline}
        </p>

        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          {title}
        </h2>

        <p className="text-sm leading-6 text-muted-foreground">{description}</p>
      </div>

      <div className="space-y-5 rounded-xl border bg-card p-5 md:p-6">
        {/* Address */}
        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <MapPin className="size-5" />
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold">{addressLabel}</h3>

            <p className="text-sm leading-6 text-muted-foreground">
              {addressLine1}
              <br />
              {addressLine2}
              <br />
              {addressCityCountry}
            </p>
          </div>
        </div>

        <div className="border-t" />

        {/* Email */}
        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Mail className="size-5" />
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold">{emailLabel}</h3>

            <a
              href={`mailto:${data.emailValue}`}
              dir="ltr"
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {data.emailValue}
            </a>
          </div>
        </div>

        <div className="border-t" />

        {/* Phone */}
        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Phone className="size-5" />
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold">{phoneLabel}</h3>

            <a
              href={`tel:${data.phoneValue.replace(/[^+\d]/g, "")}`}
              dir="ltr"
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {data.phoneValue}
            </a>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="overflow-hidden rounded-xl border">
        <iframe
          title={title}
          src={data.mapEmbedUrl}
          width="100%"
          height="280"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="block w-full"
        />
      </div>
    </section>
  )
}

export default ContactDetailsSection
