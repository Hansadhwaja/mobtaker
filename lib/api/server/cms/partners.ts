import { fetchData } from "@/lib/api/server"
import { PartnersResponse, TrustedBrandsResponse } from "@/types"

export const getPartnersCms = () => {
  return fetchData<PartnersResponse>("/api/cms/partners")
}

export const getBrands = () => {
  return fetchData<TrustedBrandsResponse>("/api/brands")
}
