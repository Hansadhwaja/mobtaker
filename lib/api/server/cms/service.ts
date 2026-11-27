import { ServiceResponse, ServicesResponse } from "@/types"
import { fetchData } from ".."

export const getServices = () => {
  return fetchData<ServicesResponse>("/services")
}

export const getServiceDetails = (slug: string) => {
  return fetchData<ServiceResponse>(`/services/${slug}`)
}
