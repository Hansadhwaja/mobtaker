import {
  ArrowDownToLine,
  Building2,
  Eye,
  Handshake,
  Target,
} from "lucide-react"
import { getTranslations } from "next-intl/server"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const CompanyProfileDetails = async () => {
  const t = await getTranslations("companyProfile")

  const highlights = [
    { key: "overview", icon: Building2 },
    { key: "vision", icon: Eye },
    { key: "mission", icon: Target },
    { key: "values", icon: Handshake },
  ] as const

  const values = t.raw("values.items") as string[]

  return (
    <div className="space-y-12 py-8 md:space-y-16 md:py-12">
      {/* Introduction */}
      <div className="max-w-4xl space-y-5">
        <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
          {t("intro.eyebrow")}
        </p>

        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          {t("intro.title")}
        </h2>

        <div className="space-y-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
          <p>{t("intro.paragraph1")}</p>
          <p>{t("intro.paragraph2")}</p>
        </div>
      </div>

      {/* Company Highlights */}
      <div className="grid gap-5 sm:grid-cols-2">
        {highlights.map(({ key, icon: Icon }) => (
          <Card
            key={key}
            className="rounded-2xl transition-shadow hover:shadow-md"
          >
            <CardHeader>
              <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon aria-hidden="true" className="size-6" />
              </div>

              <CardTitle className="text-xl">{t(`${key}.title`)}</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-sm leading-7 text-muted-foreground">
                {t(`${key}.description`)}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Core Values */}
      <div className="space-y-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
            {t("values.eyebrow")}
          </p>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t("values.sectionTitle")}
          </h2>

          <p className="text-sm leading-7 text-muted-foreground sm:text-base">
            {t("values.sectionDescription")}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {values.map((value) => (
            <div
              key={value}
              className="rounded-full border bg-card px-5 py-3 text-sm font-medium"
            >
              {value}
            </div>
          ))}
        </div>
      </div>

      {/* Company Profile PDF */}
      <div className="flex flex-col gap-5 rounded-2xl border bg-muted/30 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold sm:text-2xl">
            {t("download.title")}
          </h2>

          <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
            {t("download.description")}
          </p>
        </div>

        <Button
          nativeButton={false}
          render={
            <Link
              href="/documents/company-profile.pdf"
              download
              target="_blank"
            />
          }
          className="shrink-0"
        >
          <ArrowDownToLine className="size-4" />
          {t("download.button")}
        </Button>
      </div>
    </div>
  )
}

export default CompanyProfileDetails
