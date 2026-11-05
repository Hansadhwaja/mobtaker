import { fetchData } from "@/lib/api/server"
import { CTAResponse } from "@/types"

export const getCtaCms = () => {
  return fetchData<CTAResponse>("/api/cms/cta-banner")
}
