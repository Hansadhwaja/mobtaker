import Image from "next/image"
import { getTranslations } from "next-intl/server"
import { ArrowUpRight, MessageCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import { Company } from "@/types/Company"
import { primaryTextClasses } from "@/constants/Company"
import { getLocalizedText } from "@/utils/language/localization"
import { getCtaCms } from "@/lib/api/server/cms/cta"

interface Props {
  baseColor?: Company["baseColor"]
}

const CTASection = async ({ baseColor = "red" }: Props) => {
  const ctaDataRes = await getCtaCms()
  const ctaData = ctaDataRes?.data

  const [tagline, title, description, primaryButtonText, secondaryButtonText] =
    await Promise.all([
      getLocalizedText(ctaData.tagline),
      getLocalizedText(ctaData.title),
      getLocalizedText(ctaData.description),
      getLocalizedText(ctaData.primaryButtonText),
      getLocalizedText(ctaData.secondaryButtonText),
    ])

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="relative isolate overflow-hidden rounded-2xl bg-primary sm:rounded-3xl">
        {/* Background image */}
        <Image
          src={
            baseColor === "blue" ? "/images/cta-blue.png" : "/images/cta.png"
          }
          alt=""
          fill
          sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1280px) calc(100vw - 4rem), 1280px"
          className="object-cover object-center"
          loading="eager"
        />

        {/* Image overlays */}
        <div
          className={`absolute inset-0 ${
            baseColor === "blue"
              ? "bg-linear-to-b from-blue-950/30 via-blue-900/20 to-blue-950/70"
              : "bg-linear-to-b from-primary/20 via-primary/10 to-primary/50"
          }`}
        />

        {/* Content */}
        <div className="relative z-10 mx-auto flex min-h-[360px] max-w-4xl flex-col items-center justify-center px-5 py-14 text-center sm:min-h-[420px] sm:px-10 sm:py-20 lg:min-h-[460px] lg:px-16 lg:py-24">
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-primary-foreground/75 uppercase sm:text-sm sm:tracking-[0.2em]">
            <span className="h-px w-7 bg-primary-foreground/60" />
            {tagline}
            <span className="h-px w-7 bg-primary-foreground/60" />
          </p>

          <h2 className="max-w-3xl text-3xl leading-[1.15] font-semibold tracking-tight text-primary-foreground sm:text-4xl md:text-5xl lg:text-6xl">
            {title}
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-primary-foreground/80 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
            {description}
          </p>

          <div className="mt-8 grid w-full max-w-lg grid-cols-1 gap-3 sm:mt-9 sm:grid-cols-2 sm:gap-4">
            <Button
              nativeButton={false}
              render={<Link href={ctaData.primaryButtonUrl} />}
              size="lg"
              className={`h-12 w-full gap-2 rounded-full bg-primary-foreground px-6 font-semibold shadow-lg shadow-black/10 transition-colors hover:bg-primary-foreground/90 ${primaryTextClasses[baseColor]}`}
            >
              {primaryButtonText}
              <ArrowUpRight className="size-4 rtl:-rotate-90" />
            </Button>

            <Button
              nativeButton={false}
              render={<Link href={ctaData.secondaryButtonUrl} />}
              size="lg"
              variant="outline"
              className="h-12 w-full gap-2 rounded-full border-primary-foreground/40 bg-primary-foreground/10 px-6 font-semibold text-primary-foreground backdrop-blur-sm transition-colors hover:border-primary-foreground/60 hover:bg-primary-foreground/20 hover:text-primary-foreground"
            >
              <MessageCircle className="size-4" />
              {secondaryButtonText}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTASection
