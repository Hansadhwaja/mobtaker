import Image from "next/image"
import { useTranslations } from "next-intl"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const CompanyDetails = () => {
  const t = useTranslations("homepage.companyDetails")

  return (
    <Card className="overflow-hidden rounded-2xl border-border/60 bg-card p-0 shadow-sm">
      <div className="flex flex-col md:flex-row">
        <div className="relative min-h-64 w-full md:min-h-full md:w-[42%]">
          <Image
            src="/images/company-image.jpg"
            alt={t("imageAlt")}
            fill
            sizes="(max-width: 768px) 100vw, 42vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="flex-1 p-6 sm:p-8 lg:p-10">
          <CardHeader className="space-y-4 p-0">
            <Badge variant="secondary" className="w-fit">
              {t("classification")}
            </Badge>

            <CardTitle className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
              {t("title")}
            </CardTitle>

            <CardDescription className="text-sm leading-7 text-muted-foreground sm:text-base">
              {t("description")}
            </CardDescription>
          </CardHeader>

          <CardContent className="mt-6 space-y-5 p-0">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold">{t("headquarters")}</h3>

              <div className="flex items-start gap-2 text-sm leading-6 text-muted-foreground">
                <span className="mt-1 shrink-0">📍</span>
                <p>{t("location")}</p>
              </div>
            </div>

            <div className="h-px bg-border" />

            <div className="space-y-2">
              <h3 className="text-sm font-semibold">{t("sectorsTitle")}</h3>

              <div className="flex flex-wrap gap-2">
                {(t.raw("sectors") as string[]).map((sector) => (
                  <Badge
                    key={sector}
                    variant="outline"
                    className="rounded-full px-3 py-1 font-normal"
                  >
                    {sector}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </div>
      </div>
    </Card>
  )
}

export default CompanyDetails
