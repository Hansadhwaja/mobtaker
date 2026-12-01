import { fetchData } from "@/lib/api/server"
import { CertificatesCmsResponse } from "@/types"

export const getCertificates = () => {
  return fetchData<CertificatesCmsResponse>("/api/certificates")
}
