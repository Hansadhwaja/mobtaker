import { Building2, MapPin } from "lucide-react"

import type { GroupStructureSection as GroupStructureSectionType } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  data: GroupStructureSectionType
}

const GroupStructureSection = async ({ data }: Props) => {
  const [title, entities] = await Promise.all([
    getLocalizedText(data.title),
    Promise.all(
      data.entities.map(async (item) => ({
        id: item.id,
        entity: await getLocalizedText(item.entity),
        location: await getLocalizedText(item.location),
        role: await getLocalizedText(item.role),
      }))
    ),
  ])

  return (
    <section className="page-container">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-primary" />

            <h2 className="font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {title}
            </h2>

            <span className="h-px w-8 bg-primary" />
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {entities.map((item) => (
            <article
              key={item.id}
              className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-md sm:p-8"
            >
              <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <Building2 className="size-6" />
              </div>

              <h3 className="font-heading text-xl leading-snug font-semibold text-foreground sm:text-2xl">
                {item.entity}
              </h3>

              <div className="mt-4 flex items-center gap-2 text-sm font-medium text-primary">
                <MapPin className="size-4 shrink-0" />
                <span>{item.location}</span>
              </div>

              <p className="mt-5 border-t border-border pt-5 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                {item.role}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default GroupStructureSection
