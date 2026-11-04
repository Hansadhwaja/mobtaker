import Image from "next/image"
import { getTranslations } from "next-intl/server"
import { Target, TrendingUp } from "lucide-react"

import { PurposeSection } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  data: PurposeSection
}

const CompanyVision = async ({ data }: Props) => {
  const t = await getTranslations("homepage.companyVision")

  const [tagline, title, description, tags] = await Promise.all([
    getLocalizedText(data.tagline),
    getLocalizedText(data.title),
    getLocalizedText(data.description),
    Promise.all(
      data.tags.map(async (tag) => ({
        ...tag,
        title: await getLocalizedText(tag.title),
        description: await getLocalizedText(tag.description),
      }))
    ),
  ])

  const icons = [Target, TrendingUp]

  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <div className="space-y-10 sm:space-y-12">
        {/* Section Introduction */}
        <div className="mx-auto max-w-4xl space-y-4 text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-primary uppercase">
            {tagline}
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            {description}
          </p>
        </div>

        {/* Vision and Mission */}
        <div className="grid gap-5 sm:grid-cols-2">
          {tags.map((tag, index) => {
            const Icon = icons[index % icons.length]

            return (
              <div
                key={tag.id}
                className="flex gap-4 rounded-2xl border border-border/60 bg-card p-5 sm:p-7"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">{tag.title}</h3>

                  <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                    {tag.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Larger Informative Image */}
        <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-muted shadow-sm sm:rounded-3xl">
          <Image
            src={data.image}
            alt={title}
            width={800}
            height={600}
            priority
            className="h-full w-full object-cover"
          />
        </div>

        {/* Investment Strategy */}
        <div className="flex flex-col gap-3 border-s-2 border-primary ps-5 sm:ps-7">
          <p className="text-sm font-semibold tracking-[0.2em] text-primary uppercase">
            {t("planEyebrow")}
          </p>

          <h3 className="max-w-3xl text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
            {t("planTitle")}
          </h3>
        </div>
      </div>
    </section>
  )
}

export default CompanyVision
