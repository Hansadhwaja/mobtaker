import type { AboutPurposeSection } from "@/types"
import { getLucideIcon } from "@/utils/icons"
import { getLocalizedText } from "@/utils/language/localization"

import ObjectiveCard from "./ObjectiveCard"
import PurposeHighlight from "./PurposeHighlight"
import { Target } from "lucide-react"

interface Props {
  data: AboutPurposeSection
}

const ObjectivesSection = async ({ data }: Props) => {
  const [
    tagline,
    title,
    description,
    highlightTitle,
    highlightDescription,
    objectivesTagline,
    objectivesTitle,
    objectives,
  ] = await Promise.all([
    getLocalizedText(data.tagline),
    getLocalizedText(data.title),
    getLocalizedText(data.description),
    getLocalizedText(data.highlightTitle),
    getLocalizedText(data.highlightDescription),
    getLocalizedText(data.objectivesTagline),
    getLocalizedText(data.objectivesTitle),
    Promise.all(
      data.objectives.map(async (objective) => ({
        id: objective.id,
        number: objective.number,
        title: await getLocalizedText(objective.title),
        Icon: getLucideIcon(objective.icon),
      }))
    ),
  ])

  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="pointer-events-none absolute inset-y-0 start-0 -z-10 w-1/2 bg-gradient-to-r from-primary/[0.04] to-transparent rtl:bg-gradient-to-l" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Introduction */}
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center rounded-full border border-primary/15 bg-primary/[0.06] px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              {tagline}
            </span>

            <h2 className="mt-5 text-3xl leading-tight font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {title}
            </h2>

            <div className="my-6 h-1 w-16 rounded-full bg-primary" />

            <p className="max-w-xl text-sm leading-8 text-muted-foreground sm:text-base">
              {description}
            </p>

            <PurposeHighlight
              title={highlightTitle}
              description={highlightDescription}
              Icon={getLucideIcon(data.highlightIcon)}
            />
          </div>

          {/* Objectives */}
          <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Target className="size-6" strokeWidth={1.8} />
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  {objectivesTagline}
                </p>
                <h3 className="mt-1 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  {objectivesTitle}
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              {objectives.map((objective, index) => (
                <ObjectiveCard
                  key={objective.id}
                  objective={objective}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ObjectivesSection
