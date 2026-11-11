import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ServiceFeature } from "@/types/Services"
import { LocalizedText } from "@/types/common.types"
import { getLocalizedText } from "@/utils/language/localization"
import ServiceDetailsFeatureCard from "./ServiceDetailsFeatureCard"
import { getLucideIcon } from "@/utils/icons"

interface Props {
  title: LocalizedText
  features: ServiceFeature[]
}

const ServiceDetailsFeatures = async ({ title, features }: Props) => {
  const localizedTitle = await getLocalizedText(title)

  return (
    <Card className="rounded-2xl border-0 bg-muted/40 shadow-none">
      <CardHeader>
        <CardTitle className="text-xl font-semibold sm:text-2xl">
          {localizedTitle}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {features.map((feature) => {
          const Icon = getLucideIcon(feature.icon)
          return (
            <ServiceDetailsFeatureCard
              key={feature.id}
              feature={feature}
              Icon={Icon}
            />
          )
        })}
      </CardContent>
    </Card>
  )
}

export default ServiceDetailsFeatures
