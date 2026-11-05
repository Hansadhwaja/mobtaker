import { fetchData } from "@/lib/api/server"
import { ContactUsResponse } from "@/types"

export const getContactCms = () => {
  return fetchData<ContactUsResponse>("/api/cms/contact")
}
