import { MapPin, Mail, Phone } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { companyInfo } from "@/config/company"

const ContactDetailsSection = async () => {
  const t = await getTranslations("contact.details")

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium tracking-widest text-primary uppercase">
          {t("eyebrow")}
        </p>

        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          {t("title")}
        </h2>

        <p className="text-sm leading-6 text-muted-foreground">
          {t("description")}
        </p>
      </div>

      <div className="space-y-5 rounded-xl border bg-card p-5 md:p-6">
        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <MapPin className="size-5" />
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold">{t("address.title")}</h3>

            <p className="text-sm leading-6 text-muted-foreground">
              {t("address.line1")}
              <br />
              {t("address.line2")}
              <br />
              {t("address.line3")}
            </p>
          </div>
        </div>

        <div className="border-t" />

        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Mail className="size-5" />
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold">{t("email.title")}</h3>

            <a
              href={`mailto:${companyInfo.email}`}
              dir="ltr"
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {companyInfo.email}
            </a>
          </div>
        </div>

        <div className="border-t" />

        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Phone className="size-5" />
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold">{t("phone.title")}</h3>

            <a
              href={`tel:${companyInfo.phone.replace(/[^+\d]/g, "")}`}
              dir="ltr"
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {companyInfo.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border">
        <iframe
          title={t("mapTitle")}
          src="https://maps.google.com/maps?q=Al-Mansour%20District%2C%20Baghdad%2C%20Iraq&t=&z=13&ie=UTF8&iwloc=&output=embed"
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
