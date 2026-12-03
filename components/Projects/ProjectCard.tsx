import type { Project } from "@/types/Projects"
import { getLocalizedText } from "@/utils/language/localization"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getImageUrl } from "@/utils/image"

interface Props {
  project: Project
}

const ProjectCard = async ({ project }: Props) => {
  const [category, title, description, client] = await Promise.all([
    getLocalizedText(project.category),
    getLocalizedText(project.title),
    getLocalizedText(project.description),
    getLocalizedText(project.client),
  ])

  return (
    <Card className="group flex h-full flex-col overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Project Image */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        <Image
          src={getImageUrl(project.image)}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <CardHeader className="gap-3">
        <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          {category}
        </span>

        <CardTitle className="text-xl leading-snug">{title}</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-5 py-5">
        <p className="text-sm leading-6 text-muted-foreground">{description}</p>

        {/* Client Information */}
        {client && (
          <div className="mt-auto border-t pt-4">
            <p className="text-xs text-muted-foreground">Client</p>
            <p className="text-sm font-medium">{client}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default ProjectCard
