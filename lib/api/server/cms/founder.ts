import { fetchData } from "@/lib/api/server"
import { FounderResponse } from "@/types"

export const getFounderCms = () => {
  return fetchData<FounderResponse>("/api/cms/founder")
}
