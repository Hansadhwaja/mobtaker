import Image from "next/image"
import { Certificate } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  certificate: Certificate
}

const CertificateCard = async ({ certificate }: Props) => {
  const [certificateName, holder, scope] = await Promise.all([
    getLocalizedText(certificate.certificate),
    getLocalizedText(certificate.holder),
    getLocalizedText(certificate.scope),
  ])

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow duration-300 hover:shadow-lg">
      {/* Certificate Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {certificate.imageUrl ? (
          <Image
            src={certificate.imageUrl}
            alt={certificateName}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-4 transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-muted-foreground">Certificate Image</p>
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
          <div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Certificate Number
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {certificate.number}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Scope
            </p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {scope}
            </p>
          </div>
        </div>

        {certificate.pdfUrl && (
          <a
            href={certificate.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-fit items-center text-sm font-semibold text-primary hover:underline"
          >
            View Certificate →
          </a>
        )}
      </div>
    </article>
  )
}

export default CertificateCard
