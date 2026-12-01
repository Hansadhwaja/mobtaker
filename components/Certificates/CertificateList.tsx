import { Certificate } from "@/types"
import CertificateCard from "./CertificateCard"

interface Props {
  certificates: Certificate[]
}

const CertificatesList = ({ certificates }: Props) => {
  if (!certificates.length) return null

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {certificates.map((certificate) => (
        <CertificateCard key={certificate.id} certificate={certificate} />
      ))}
    </div>
  )
}

export default CertificatesList
