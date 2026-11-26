import { ProjectsResponse } from "@/types"
import { fetchData } from "@/lib/api/server"

export const getProjectsCms = (category?: string) => {
  const params = new URLSearchParams()

  if (category && category !== "all") {
    params.set("category", category)
  }

  const query = params.toString()

  return fetchData<ProjectsResponse>(
    `/api/cms/projects${query ? `?${query}` : ""}`
  )
}
