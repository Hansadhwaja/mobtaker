import { fetchData } from "@/lib/api/server"
import { CompanyProfileResponse } from "@/types"

export const getCompanyCms = () => {
  return fetchData<CompanyProfileResponse>("/api/cms/company")
}
