import { AttractiveResponse } from "@/types"
import { fetchData } from "@/lib/api/server"

export const getAttractiveCms = () => {
  return fetchData<AttractiveResponse>("/api/cms/attractive")
}
