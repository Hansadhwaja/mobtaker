import { fetchData } from "@/lib/api/server"
import {
  CompanyProfileResponse,
  CompaniesResponse,
  WebsiteInfoResponse,
} from "@/types"

export const getCompanyCms = () => {
  return fetchData<CompanyProfileResponse>("/api/cms/company")
}

export const getCompaniesCms = () => {
  return fetchData<CompaniesResponse>("/api/cms/our-companies")
}

export const getParentCompanyCms = () => {
  return fetchData<WebsiteInfoResponse>("/api/parent-company")
}
