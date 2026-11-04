import { fetchData } from "@/lib/api/server"
import { HomeCmsResponse } from "@/types"

export const getHomeCms = () => {
  return fetchData<HomeCmsResponse>("/api/cms/home")
}
