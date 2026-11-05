import { fetchData } from "@/lib/api/server"
import { ProjectsResponse } from "@/types"

export const getProjectsCms = () => {
  return fetchData<ProjectsResponse>("/api/cms/projects")
}
