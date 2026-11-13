import { Link } from "@/i18n/navigation"

import { Button } from "@/components/ui/button"
import { CtaBanner } from "@/types/Services"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  banner: CtaBanner
}

const ServiceCtaBanner = async ({ banner }: Props) => {
  const [heading, description, buttonText] = await Promise.all([
    getLocalizedText(banner.heading),
    getLocalizedText(banner.description),
    getLocalizedText(banner.buttonText),
  ])

  return (
    <div className="rounded-2xl border bg-primary/5 px-6 py-8 sm:px-10 sm:py-10 lg:px-12">
      <div className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {heading}
        </h2>

        <p className="text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
          {description}
        </p>

        <Button nativeButton={false} render={<Link href={banner.buttonLink} />}>
          {buttonText}
        </Button>
      </div>
    </div>
  )
}

export default ServiceCtaBanner
