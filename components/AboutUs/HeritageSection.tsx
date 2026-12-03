import Image from "next/image"
import { HeritageSectionType } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"
import { getImageUrl } from "@/utils/image"

interface Props {
  data: HeritageSectionType
}

const HeritageSection = async ({ data }: Props) => {
  const [tagline, title, description, badgeText] = await Promise.all([
    getLocalizedText(data.tagline),
    getLocalizedText(data.title),
    getLocalizedText(data.description),
    getLocalizedText(data.badgeText),
  ])

  return (
    <section className="overflow-hidden page-container">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16 p-4">
        {/* Content */}
        <div className="flex flex-col items-start">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase sm:text-sm">
              {tagline}
            </p>
          </div>

          <h2 className="max-w-xl font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {title}
          </h2>

          <p className="mt-6 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            {description}
          </p>
        </div>

        {/* Image */}
        <div className="relative">
          <div className="absolute -inset-e-3 -top-3 h-24 w-24 rounded-tr-3xl border-t-2 border-r-2 border-primary/40 sm:-inset-e-4 sm:-top-4 sm:h-32 sm:w-32 rtl:-rotate-90" />

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted shadow-xl">
            <Image
              src={getImageUrl(data.image)}
              alt={title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
              loading="eager"
            />
          </div>

          <div className="absolute -start-3 -bottom-4 rounded-xl border border-border bg-card px-5 py-4 shadow-lg sm:-start-5 sm:-bottom-5 sm:px-7 sm:py-5">
            <p className="font-heading text-2xl font-semibold text-primary sm:text-3xl">
              {data.badgeYear}
            </p>
            <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
              {badgeText}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeritageSection
