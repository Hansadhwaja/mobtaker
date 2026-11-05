import { fetchData } from "@/lib/api/server"
import { PartnersResponse } from "@/types"

export const getPartnersCms = () => {
  return fetchData<PartnersResponse>("/api/cms/partners")
}
