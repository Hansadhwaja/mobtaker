import { Globe } from "lucide-react"

import { CorporateOfficeSection } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  data: CorporateOfficeSection
}

const WebsiteData = async ({ data }: Props) => {
  const [label] = await Promise.all([getLocalizedText(data.websiteLabel)])

  return (
    <div className="flex items-start gap-4">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Globe className="size-5" />
      </div>

      <div className="space-y-1">
        <h3 className="font-semibold">{label}</h3>
        <a
          href={data.websiteValue}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm leading-6 text-muted-foreground transition-colors hover:text-primary hover:underline"
        >
          {data.websiteValue}
        </a>
      </div>
    </div>
  )
}

export default WebsiteData
