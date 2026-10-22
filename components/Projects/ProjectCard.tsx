import type { ProjectCardData } from "@/types/Projects"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import StatusBadge from "../common/Badge/StatusBadge"

type ProjectCardProps = {
  project: ProjectCardData
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <CardHeader className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            {project.category}
          </span>

          <StatusBadge status={project.status} />
        </div>

        <CardTitle className="text-xl leading-snug">{project.title}</CardTitle>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="text-sm leading-6 text-muted-foreground">
          {project.description}
        </p>
      </CardContent>
    </Card>
  )
}

export default ProjectCard
