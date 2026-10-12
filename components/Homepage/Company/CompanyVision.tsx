import Image from "next/image"
import { useTranslations } from "next-intl"
import { Target, TrendingUp } from "lucide-react"

const CompanyVision = () => {
  const t = useTranslations("homepage.companyVision")

  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <div className="space-y-10 sm:space-y-12">
        {/* Section Introduction */}
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            {t("eyebrow")}
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {t("title")}
            <span className="mt-2 block text-muted-foreground">
              {t("subtitle")}
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            {t("description")}
          </p>
        </div>

        {/* Vision and Mission */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex gap-4 rounded-2xl border border-border/60 bg-card p-5 sm:p-7">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Target className="size-6" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold">
                {t("vision.title")}
              </h3>

              <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                {t("vision.description")}
              </p>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border border-border/60 bg-card p-5 sm:p-7">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <TrendingUp className="size-6" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold">
                {t("mission.title")}
              </h3>

              <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                {t("mission.description")}
              </p>
            </div>
          </div>
        </div>

        {/* Larger Informative Image */}
        <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-muted shadow-sm sm:rounded-3xl">
          <Image
            src="/images/company-vision.jpg"
            alt={t("imageAlt")}
            width={1920}
            height={1080}
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="h-auto w-full object-contain"
            priority={false}
          />
        </div>

        {/* Investment Strategy */}
        <div className="flex flex-col gap-3 border-s-2 border-primary ps-5 sm:ps-7">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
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