import { Building2, History } from "lucide-react"
import { getTranslations } from "next-intl/server"

const HistorySection = async () => {
  const t = await getTranslations("about.historySection")

  const sections = [
    {
      key: "history" as const,
      icon: History,
    },
    {
      key: "shareholding" as const,
      icon: Building2,
    },
  ]

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="inline-flex rounded-full border border-primary/15 bg-primary/[0.06] px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            {t("eyebrow")}
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
            {t("description")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {sections.map(({ key, icon: Icon }, index) => (
            <article
              key={key}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:p-8 lg:p-10"
            >
              <div className="absolute -end-12 -top-12 size-40 rounded-full bg-primary/[0.04] transition-transform duration-500 group-hover:scale-125" />

              <div className="relative">
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-6" strokeWidth={1.8} />
                  </div>

                  <span className="text-sm font-semibold text-muted-foreground/50 tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  {t(`${key}.title`)}
                </h3>

                <div className="my-5 h-0.5 w-12 rounded-full bg-primary/40 transition-all duration-300 group-hover:w-20 group-hover:bg-primary" />

                <p className="text-sm leading-8 text-muted-foreground sm:text-base">
                  {t(`${key}.description`)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HistorySection
