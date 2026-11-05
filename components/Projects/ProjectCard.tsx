import type { Project } from "@/types/Projects"
import { getLocalizedText } from "@/utils/language/localization"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import StatusBadge from "../common/Badge/StatusBadge"

interface Props {
  project: Project
}

const ProjectCard = async ({ project }: Props) => {
  const [category, title, description] = await Promise.all([
    getLocalizedText(project.category),
    getLocalizedText(project.title),
    getLocalizedText(project.description),
  ])

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <CardHeader className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            {category}
          </span>

          <StatusBadge status={project.statusType} />
        </div>

        <CardTitle className="text-xl leading-snug">{title}</CardTitle>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="text-sm leading-6 text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}

export default ProjectCard
