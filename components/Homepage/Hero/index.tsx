
import Image from "next/image"
import { ArrowDownRight, ArrowLeft, ArrowRight } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"

import FounderCard from "./FounderCard"

const Hero = async () => {
  const t = await getTranslations("homepage.hero")

  return (
    <section className="relative isolate min-h-[580px] overflow-hidden rounded-2xl bg-[#35101b] text-white sm:min-h-[640px] lg:min-h-[700px]">
      {/* Background image */}
      <Image
        src="/images/hero.jpg"
        alt=""
        fill
        priority
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 95vw, 1280px"
        className="object-cover object-center"
      />

      {/* Brand overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-[#35101b]/95 via-[#5b1428]/80 to-[#35101b]/35 rtl:bg-linear-to-l" />
      <div className="absolute inset-0 bg-linear-to-t from-[#240a12]/55 via-transparent to-black/10" />

      {/* Decorative accent */}
      <div className="pointer-events-none absolute -end-24 -top-28 size-96 rounded-full border border-white/10 sm:size-[460px]" />
      <div className="pointer-events-none absolute -end-12 -top-16 size-72 rounded-full border border-white/10 sm:size-[340px]" />

      {/* Main content */}
      <div className="max-container relative z-10 flex min-h-[580px] flex-col justify-center py-14 pb-36 sm:min-h-[640px] sm:py-20 sm:pb-40 lg:min-h-[700px] lg:py-24">
        <div className="max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-white/70" />
            <p className="text-xs font-semibold tracking-[0.2em] text-white/75 uppercase sm:text-sm">
              {t("eyebrow")}
            </p>
          </div>

          <h1 className="max-w-3xl text-4xl leading-[1.12] font-semibold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="block">{t("title.line1")}</span>
            <span className="mt-1 block text-white/75">
              {t("title.line2")}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/75 sm:mt-7 sm:text-base sm:leading-8 lg:text-lg">
            {t("description")}
          </p>

          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap sm:mt-10">
            <Button
              nativeButton={false}
              size="lg"
              className="h-12 rounded-full bg-white px-6 font-semibold text-[#781b34] shadow-lg shadow-black/10 hover:bg-white/90 sm:px-7"
              render={
                <Link href="/services">
                  {t("primaryCta")}
                  <ArrowRight className="ms-2 size-4 rtl:rotate-180" />
                </Link>
              }
            />

            <Button
              nativeButton={false}
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-white/30 bg-white/5 px-6 font-semibold text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-[#35101b] sm:px-7"
              render={<Link href="/contact">{t("secondaryCta")}</Link>}
            />
          </div>
        </div>

        {/* Bottom accent */}
        <div className="absolute inset-x-6 bottom-6 flex items-end justify-between border-t border-white/20 pt-4 sm:inset-x-10 sm:bottom-8 sm:pt-5">
          <p className="max-w-xs text-[10px] leading-5 tracking-[0.16em] text-white/55 uppercase sm:text-xs">
            Mobtaker Group
            <span className="mx-2 text-white/30">/</span>
            {t("eyebrow")}
          </p>

          <Link
            href="/about"
            aria-label={t("secondaryCta")}
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/25 text-white/80 transition hover:bg-white hover:text-[#35101b]"
          >
            <ArrowDownRight className="size-5 rtl:-scale-x-100" />
          </Link>
        </div>
      </div>

      {/* Founder card anchored to the bottom-right */}
      <FounderCard />
    </section>
  )
}

export default Hero
