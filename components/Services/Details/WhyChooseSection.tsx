import { CheckCircle2 } from "lucide-react"

import { WhyChooseSection as WhyChooseSectionType } from "@/types/Services"
import { LocalizedText } from "@/types/common.types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  section: WhyChooseSectionType
  title: LocalizedText
}

const WhyChooseSection = async ({ section, title }: Props) => {
  const [badge, heading] = await Promise.all([
    getLocalizedText(section.badge),
    getLocalizedText(section.heading),
  ])

  const localizedTitle = await getLocalizedText(title)

  const items = await Promise.all(
    section.items.map(async (item) => ({
      id: item.id,
      text: await getLocalizedText(item.text),
    }))
  )

  return (
    <div className="space-y-7">
      <div className="max-w-2xl space-y-3">
        <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
          {badge}
        </p>

        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {heading || localizedTitle}
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-start gap-3 rounded-xl border bg-card p-5"
          >
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-primary"
            />

            <p className="text-sm leading-7 text-muted-foreground">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WhyChooseSection