import Image from "next/image"
import { getTranslations } from "next-intl/server"
import { ArrowRight, CalendarDays } from "lucide-react"

import type { Certificate } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"
import { getImageUrl } from "@/utils/image"

interface Props {
  certificate: Certificate
}

const CertificateCard = async ({ certificate }: Props) => {
  const t = await getTranslations("certificates")

  const [certificateName, holder, scope, expires, issued] = await Promise.all([
    getLocalizedText(certificate.certificate),
    getLocalizedText(certificate.holder),
    getLocalizedText(certificate.scope),
    getLocalizedText(certificate.expires),
    getLocalizedText(certificate.issued),
  ])

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow duration-300 hover:shadow-lg">
      {/* Certificate Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {certificate.imageUrl ? (
          <Image
            src={getImageUrl(certificate.imageUrl)}
            alt={certificateName}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-4 transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-muted-foreground">
              {t("imagePlaceholder")}
            </p>
          </div>
        )}
      </div>

      {/* Certificate Details */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground">
          {certificateName}
        </h3>

        <p className="mt-2 text-sm text-muted-foreground">{holder}</p>

        <div className="mt-6 space-y-4">
          {/* Certificate Number */}
          <div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {t("certificateNumber")}
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {certificate.number}
            </p>
          </div>

          {/* Scope */}
          <div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {t("scope")}
            </p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {scope}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Issued Date */}
            {certificate.issued && (
              <div>
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {t("issued")}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-foreground">
                  <CalendarDays className="size-4 text-muted-foreground" />
                  {issued}
                </p>
              </div>
            )}

            {/* Expiry Date */}
            {certificate.expires && (
              <div>
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {t("expires")}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-foreground">
                  <CalendarDays className="size-4 text-muted-foreground" />
                  {expires}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* View Certificate */}
        {certificate.pdfUrl && (
          <a
            href={certificate.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-fit items-center text-sm font-semibold text-primary hover:underline"
          >
            {t("viewCertificate")}
            <ArrowRight className="ms-2 size-4" />
          </a>
        )}
      </div>
    </article>
  )
}

export default CertificateCard
