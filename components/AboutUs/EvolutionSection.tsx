import { getTranslations } from "next-intl/server"

const EvolutionSection = async () => {
  const t = await getTranslations("about.evolution")

  return (
    <section className="bg-muted/30 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase sm:text-sm">
              {t("eyebrow")}
            </p>
            <span className="h-px w-8 bg-primary" />
          </div>

          <h2 className="font-heading text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {t("title")}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            {t("intro")}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
          <article className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-primary/10 font-heading text-lg font-bold text-primary">
              01
            </div>

            <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
              {t("cards.transformation.title")}
            </h3>

            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {t("cards.transformation.description")}
            </p>
          </article>

          <article className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-primary/10 font-heading text-lg font-bold text-primary">
              02
            </div>

            <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
              {t("cards.expansion.title")}
            </h3>

            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {t("cards.expansion.description")}
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

export default EvolutionSection