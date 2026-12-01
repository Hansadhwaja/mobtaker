import { getLocalizedText } from "@/utils/language/localization"
import { getCertificates } from "@/lib/api/server/cms/certificate"
import CertificatesList from "./CertificateList"

const CertificatesSection = async () => {
  const certificatesRes = await getCertificates()
  const certificatesData = certificatesRes?.data

  const [tagline, title, description] = await Promise.all([
    getLocalizedText(certificatesData.tagline),
    getLocalizedText(certificatesData.title),
    getLocalizedText(certificatesData.description),
  ])

  return (
    <section className="page-container overflow-hidden">
      <div className="p-4">
        {/* Section Heading */}
        <div className="mb-10 max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase sm:text-sm">
              {tagline}
            </p>
          </div>

          <h2 className="font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {title}
          </h2>

          <p className="mt-6 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            {description}
          </p>
        </div>

        <CertificatesList certificates={certificatesData.certificates} />
      </div>
    </section>
  )
}

export default CertificatesSection
