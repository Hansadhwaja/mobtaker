import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"

import FounderCard from "./FounderCard"

const Hero = async () => {
  const t = await getTranslations("homepage.hero")

  return (
    <section className="relative isolate overflow-hidden rounded-2xl bg-primary text-primary-foreground sm:rounded-3xl">
      {/* Background image */}
      <Image
        src="/images/hero.png"
        alt=""
        fill
        priority
        sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1280px) calc(100vw - 4rem), 1280px"
        className="object-cover object-center"
      />

      {/* Brand overlay */}
      <div className="absolute inset-0 bg-primary/75" />
      <div className="absolute inset-0 bg-linear-to-r from-primary via-primary/90 to-primary/40 rtl:bg-linear-to-l" />

      {/* Hero content */}
      <div className="relative z-10 flex min-h-[520px] flex-col justify-center px-5 py-14 sm:min-h-[600px] sm:px-10 sm:py-20 lg:min-h-[680px] lg:px-16 lg:py-24">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="mb-5 flex items-center gap-3 sm:mb-6">
            <span className="h-px w-8 shrink-0 bg-primary-foreground/60 sm:w-10" />

            <p className="text-xs font-semibold tracking-[0.18em] text-primary-foreground/75 uppercase sm:text-sm sm:tracking-[0.2em]">
              {t("eyebrow")}
            </p>
          </div>

          {/* Heading */}
          <h1 className="max-w-3xl text-4xl leading-[1.12] font-semibold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="block">{t("title.line1")}</span>

            <span className="mt-2 block text-primary-foreground/75">
              {t("title.line2")}
            </span>
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-xl text-sm leading-7 text-primary-foreground/80 sm:mt-7 sm:text-base sm:leading-8 lg:text-lg">
            {t("description")}
          </p>

          {/* Actions */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-9 sm:flex sm:flex-wrap sm:gap-4">
            <Button
              nativeButton={false}
              size="lg"
              className="h-12 w-full rounded-full bg-primary-foreground px-6 font-semibold text-primary shadow-lg shadow-black/10 transition-colors hover:bg-primary-foreground/90 sm:w-auto sm:px-7"
              render={<Link href="/services" />}
            >
              {t("primaryCta")}
              <ArrowRight className="ms-2 size-4 rtl:rotate-180" />
            </Button>

            <Button
              nativeButton={false}
              size="lg"
              variant="outline"
              className="h-12 w-full rounded-full border-primary-foreground/35 bg-primary-foreground/5 px-6 font-semibold text-primary-foreground backdrop-blur-sm transition-colors hover:border-primary-foreground/60 hover:bg-primary-foreground/10 hover:text-primary-foreground sm:w-auto sm:px-7"
              render={<Link href="/contact" />}
            >
              {t("secondaryCta")}
            </Button>
          </div>
        </div>
      </div>

      {/* Founder card */}
      <FounderCard />
    </section>
  )
}

export default Hero
