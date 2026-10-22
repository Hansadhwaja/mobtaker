import { getTranslations } from "next-intl/server"
import ProjectCard from "./ProjectCard"
import { projects } from "@/constants/Projects"

const ProjectsList = async () => {
  const t = await getTranslations("projects")

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={{
            id: project.id,
            image: project.image,
            status: project.status,
            title: t(`items.${project.translationKey}.title`),
            category: t(`items.${project.translationKey}.category`),
            description: t(`items.${project.translationKey}.description`),
          }}
        />
      ))}
    </div>
  )
}

export default ProjectsList
