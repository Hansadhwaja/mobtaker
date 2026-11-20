import Image from "next/image"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

import { AboutSectorsSection } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"
import { getTranslations } from "next-intl/server"

interface Props {
  data: AboutSectorsSection
}

const CompanyDetails = async ({ data }: Props) => {
  const t = await getTranslations("homepage.companyDetails")

  const [title, description, location, sectors] = await Promise.all([
    getLocalizedText(data.title),
    getLocalizedText(data.description),
    getLocalizedText(data.location),
    Promise.all(
      data.sectors.map(async (sector) => ({
        ...sector,
        title: await getLocalizedText(sector.title),
      }))
    ),
  ])

  return (
    <section className="page-container">
    <Card className="overflow-hidden rounded-2xl border-border/60 bg-card p-0 shadow-sm">
      <div className="flex flex-col md:flex-row">
        {/* Image */}
        <div className="relative min-h-64 w-full md:min-h-full md:w-[42%]">
          <Image
            src={data.image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 42vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Content */}
        <div className="flex-1 p-6 sm:p-8 lg:p-10">
          <CardHeader className="space-y-4 p-0">
            <CardTitle className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
              {title}
            </CardTitle>

            <CardDescription className="text-sm leading-7 text-muted-foreground sm:text-base">
              {description}
            </CardDescription>
          </CardHeader>

          <CardContent className="mt-6 space-y-6 p-0">
            {/* Headquarters */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold">{t("headquarters")}</h3>

              <div className="flex items-start gap-2 text-sm leading-6 text-muted-foreground">
                <span className="mt-1 shrink-0">📍</span>
                <p>{location}</p>
              </div>
            </div>

            <div className="h-px bg-border" />

            {/* Sectors */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold">{t("sectorsTitle")}</h3>

              <div className="flex flex-wrap gap-2">
                {sectors.map((sector) => (
                  <Badge
                    key={sector.id}
                    variant="outline"
                    className="rounded-full px-3 py-1 font-normal"
                  >
                    {sector.title}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </div>
      </div>
    </Card>
    </section>
  )
}

export default CompanyDetails
