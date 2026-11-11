import {
  ServiceResponse,
  ServicesPageResponse,
  ServicesResponse,
} from "@/types"
import { fetchData } from ".."

export const getServices = () => {
  return fetchData<ServicesResponse>("/services")
}

export const getServiceCms = () => {
  return fetchData<ServicesPageResponse>("/api/cms/services")
}

export const getServiceDetails = (slug: string) => {
  return fetchData<ServiceResponse>(`/services/${slug}`)
}
