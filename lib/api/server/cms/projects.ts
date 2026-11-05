
import { ProjectsResponse } from "@/types"
import { fetchData } from "@/lib/api/server"

export const getProjectsCms = () => {
  return fetchData<ProjectsResponse>("/api/cms/projects")
}
