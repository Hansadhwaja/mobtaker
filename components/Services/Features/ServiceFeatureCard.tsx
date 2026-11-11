import { ServiceCard } from "@/types"

import { getLocalizedText } from "@/utils/language/localization"
import { LucideIcon } from "lucide-react"

interface Props {
  feature: ServiceCard
  Icon: LucideIcon
}

const ServiceFeatureCard = async ({ feature, Icon }: Props) => {
  const [title, description] = await Promise.all([
    getLocalizedText(feature.title),
    getLocalizedText(feature.description),
  ])

  return (
    <article className="rounded-2xl border bg-card p-6 transition-shadow hover:shadow-md sm:p-7">
      <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="size-6" />
      </div>

      <h3 className="mb-3 text-lg leading-snug font-semibold">{title}</h3>

      <p className="text-sm leading-7 text-muted-foreground">{description}</p>
    </article>
  )
}

export default ServiceFeatureCard
