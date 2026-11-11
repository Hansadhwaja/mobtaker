import { ProjectsInnovatorResponse } from "@/types"
import { fetchData } from "@/lib/api/server"

export const getInnovatorCms = () => {
  return fetchData<ProjectsInnovatorResponse>("/api/cms/projects-innovator")
}
