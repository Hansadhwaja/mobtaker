import { CheckCircle2, Handshake, Target } from "lucide-react"
import { getTranslations } from "next-intl/server"

const ObjectivesSection = async () => {
  const t = await getTranslations("about.objectives")

  const objectives = [
    { key: "projectManagement", icon: Target },
    { key: "communityService", icon: Handshake },
    { key: "clientPartnership", icon: CheckCircle2 },
  ] as const

  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="pointer-events-none absolute inset-y-0 start-0 -z-10 w-1/2 bg-gradient-to-r from-primary/[0.04] to-transparent rtl:bg-gradient-to-l" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Introduction */}
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center rounded-full border border-primary/15 bg-primary/[0.06] px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              {t("eyebrow")}
            </span>

            <h2 className="mt-5 text-3xl leading-tight font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {t("title")}
            </h2>

            <div className="my-6 h-1 w-16 rounded-full bg-primary" />

            <p className="max-w-xl text-sm leading-8 text-muted-foreground sm:text-base">
              {t("description")}
            </p>

            <div className="mt-8 flex items-start gap-4 rounded-xl border border-border/70 bg-card p-5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Handshake className="size-5" strokeWidth={1.8} />
              </div>

              <div>
                <h3 className="font-semibold text-foreground">
                  {t("commitmentTitle")}
                </h3>
                <p className="mt-1 text-sm leading-7 text-muted-foreground">
                  {t("commitmentDescription")}
                </p>
              </div>
            </div>
          </div>

          {/* Objectives */}
          <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Target className="size-6" strokeWidth={1.8} />
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  {t("listEyebrow")}
                </p>
                <h3 className="mt-1 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  {t("listTitle")}
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              {objectives.map(({ key, icon: Icon }, index) => (
                <article
                  key={key}
                  className="group flex items-start gap-4 rounded-xl border border-border/60 bg-background p-4 transition-all duration-300 hover:border-primary/30 hover:bg-primary/[0.03] sm:p-5"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" strokeWidth={1.8} />
                  </div>

                  <div className="min-w-0 flex-1 pt-0.5">
                    <h4 className="leading-6 font-semibold text-foreground">
                      {t(`items.${key}`)}
                    </h4>
                  </div>

                  <span className="pt-1 text-xs font-semibold text-muted-foreground/50 tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ObjectivesSection
