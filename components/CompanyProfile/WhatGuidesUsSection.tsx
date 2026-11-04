import { ArrowDownToLine } from "lucide-react"
import { Button } from "@/components/ui/button"
import type {
  WhatGuidesUsSection as WhatGuidesUsSectionType,
  CompanyProfilePrinciple,
} from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  data: WhatGuidesUsSectionType
}

const WhatGuidesUsSection = async ({ data }: Props) => {
  const [
    tagline,
    title,
    description,
    downloadTitle,
    downloadDescription,
    buttonText,
    principles,
  ] = await Promise.all([
    getLocalizedText(data.tagline),
    getLocalizedText(data.title),
    getLocalizedText(data.description),
    getLocalizedText(data.downloadBox.title),
    getLocalizedText(data.downloadBox.description),
    getLocalizedText(data.downloadBox.buttonText),
    Promise.all(
      data.principles.map(async (principle: CompanyProfilePrinciple) => ({
        id: principle.id,
        value: await getLocalizedText({
          en: principle.en,
          ar: principle.ar,
        }),
      }))
    ),
  ])

  return (
    <div className="space-y-8">
      {/* Core Values */}
      <div className="space-y-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
            {tagline}
          </p>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {title}
          </h2>

          <p className="text-sm leading-7 text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {principles.map((principle) => (
            <div
              key={principle.id}
              className="rounded-full border bg-card px-5 py-3 text-sm font-medium"
            >
              {principle.value}
            </div>
          ))}
        </div>
      </div>

      {/* Company Profile PDF */}
      {data.downloadBox.pdfUrl && (
        <div className="flex flex-col gap-5 rounded-2xl border bg-muted/30 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold sm:text-2xl">
              {downloadTitle}
            </h2>

            <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
              {downloadDescription}
            </p>
          </div>

          <Button
            nativeButton={false}
            render={
              <a
                href={data.downloadBox.pdfUrl}
                download={data.downloadBox.pdfName}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            className="shrink-0"
          >
            <ArrowDownToLine className="size-4" />
            {buttonText}
          </Button>
        </div>
      )}
    </div>
  )
}

export default WhatGuidesUsSection
