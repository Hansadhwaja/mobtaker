import { MedicsInnovatorApiResponse } from "@/types"
import { fetchData } from "@/lib/api/server"

export const getMedicsCms = () => {
  return fetchData<MedicsInnovatorApiResponse>("/api/cms/medics-innovator")
}
