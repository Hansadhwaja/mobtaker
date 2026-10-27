import { getTranslations } from "next-intl/server"
import { ShieldCheck } from "lucide-react"

const InvestmentFactorsSection = async () => {
  const t = await getTranslations("factors")

  const factors = [
    "stability",
    "strategicLocation",
    "naturalResources",
    "marketPotential",
    "governmentInitiatives",
    "partnerships",
  ] as const

  return (
    <section className="py-12 md:py-20">
      <div className="space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
            {t("eyebrow")}
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {t("title")}
          </h2>

          <p className="text-sm leading-7 text-muted-foreground sm:text-base">
            {t("description")}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {factors.map((factor) => (
            <article
              key={factor}
              className="group rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:p-7"
            >
              <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <ShieldCheck aria-hidden="true" className="size-5" />
              </div>

              <h3 className="mb-3 text-lg font-semibold tracking-tight text-foreground">
                {t(`items.${factor}.title`)}
              </h3>

              <p className="text-sm leading-7 text-muted-foreground">
                {t(`items.${factor}.description`)}
              </p>
            </article>
          ))}
        </div>

        <div className="rounded-2xl border bg-muted/30 p-6 sm:p-8 lg:p-10">
          <div className="max-w-4xl space-y-4">
            <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {t("commitment.title")}
            </h3>

            <p className="text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {t("commitment.description")}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default InvestmentFactorsSection
