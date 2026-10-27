import Image from "next/image"
import { getTranslations } from "next-intl/server"

const InvestmentDetails = async () => {
  const t = await getTranslations("investment.details")

  return (
    <section className="py-12 md:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Content */}
        <div className="space-y-6">
          <div className="space-y-4">
            <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
              {t("eyebrow")}
            </p>

            <h2 className="max-w-2xl text-3xl leading-tight font-bold tracking-tight text-foreground sm:text-4xl xl:text-5xl">
              {t("title")}
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            <p>{t("paragraph1")}</p>
            <p>{t("paragraph2")}</p>
            <p>{t("paragraph3")}</p>
          </div>
        </div>

        {/* Image */}
        <div className="flex min-w-0 items-center justify-center rounded-2xl border bg-muted/20 p-3 sm:p-6 lg:p-8">
          <div className="relative w-full">
            <Image
              src="/images/investment/investment-details.png"
              alt={t("imageAlt")}
              width={1200}
              height={900}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-auto max-h-[520px] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default InvestmentDetails