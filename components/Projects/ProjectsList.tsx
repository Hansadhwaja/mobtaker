import ProjectCard from "./ProjectCard"
import { Project } from "@/types"

interface Props {
  projects: Project[]
}

const ProjectsList = ({ projects }: Props) => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}

export default ProjectsList
