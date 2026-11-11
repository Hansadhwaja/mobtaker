import { ServiceFeature } from "@/types/Services"
import { getLocalizedText } from "@/utils/language/localization"
import { LucideIcon } from "lucide-react"

interface Props {
  feature: ServiceFeature
  Icon: LucideIcon
}

const ServiceDetailsFeatureCard = async ({ feature, Icon }: Props) => {
  const [title, description] = await Promise.all([
    getLocalizedText(feature.title),
    getLocalizedText(feature.description),
  ])

  return (
    <div className="flex gap-4">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon aria-hidden="true" className="size-5" />
      </div>

      <div className="space-y-1">
        <h3 className="font-semibold text-foreground">{title}</h3>

        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}

export default ServiceDetailsFeatureCard
