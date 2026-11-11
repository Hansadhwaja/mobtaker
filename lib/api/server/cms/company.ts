import { fetchData } from "@/lib/api/server"
import { CompanyProfileResponse, CompaniesResponse } from "@/types"

export const getCompanyCms = () => {
  return fetchData<CompanyProfileResponse>("/api/cms/company")
}

export const getCompaniesCms = () => {
  return fetchData<CompaniesResponse>("/api/cms/our-companies")
}

