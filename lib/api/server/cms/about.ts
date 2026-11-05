import { fetchData } from "@/lib/api/server"
import { AboutUsResponse } from "@/types"

export const getAboutCms = () => {
  return fetchData<AboutUsResponse>("/api/cms/about")
}
