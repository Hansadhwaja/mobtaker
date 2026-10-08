"use client"

import Image from "next/image"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import { cn } from "cn"

const Hero = () => {
  const t = useTranslations("homepage.hero")
  const locale = useLocale()

  const isArabic = locale === "ar"

  return (
    <section className="relative aspect-video overflow-hidden rounded-2xl">
      {/* Background image */}
      <Image
        src="/images/hero.jpg"
        alt=""
        fill
        priority
        className="object-cover"
      />

      {/* Brand gradient */}
      <div
        className={cn(
          "absolute inset-0",
          isArabic
            ? "bg-linear-to-l from-primary/60 via-primary/70 to-primary/80"
            : "bg-linear-to-r from-primary/60 via-primary/70 to-primary/80"
        )}
      />

      {/* Subtle overall contrast */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Content */}
      <div className="max-container relative flex min-h-[680px] items-center">
        <div className="flex w-full items-center justify-between gap-12 py-20">
          {/* Main content */}
          <div className="max-w-3xl text-start text-white">
            <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-white/80 uppercase">
              {t("eyebrow")}
            </p>

            <h1 className="font-heading text-5xl leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              {t("title.line1")}
              <br />
              {t("title.line2")}
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
              {t("description")}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                className="h-12 rounded-full bg-white px-7 text-primary hover:bg-white/90"
                render={
                  <Link href="/services">
                    {t("primaryCta")}

                    {isArabic ? (
                      <ArrowLeft className="ms-2 size-4" />
                    ) : (
                      <ArrowRight className="ms-2 size-4" />
                    )}
                  </Link>
                }
              />

              <Button
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-white/40 bg-white/10 px-7 text-white backdrop-blur-sm hover:bg-white hover:text-foreground"
                render={<Link href="/contact">{t("secondaryCta")}</Link>}
              />
            </div>
          </div>

          {/* Founder */}
          <div className="hidden w-[380px] shrink-0 lg:block">
            <div className="flex items-center gap-4 rounded-xl border border-white/20 bg-black/20 p-3 backdrop-blur-md">
              {/* Founder image */}
              <div className="relative size-20 shrink-0 overflow-hidden rounded-lg">
                <Image
                  src="/images/founder.jpg"
                  alt={t("founder.name")}
                  fill
                  sizes="80px"
                  className="object-cover object-center"
                />
              </div>

              {/* Founder content */}
              <div className="min-w-0 flex-1 text-start">
                <p className="text-[10px] font-semibold tracking-[0.15em] text-white/60 uppercase">
                  {t("founder.label")}
                </p>

                <p
                  className="mt-1 line-clamp-2 text-xs leading-5 text-white/80"
                  aria-description={t("founder.note")}
                >
                  {t("founder.note")}
                </p>

                <div className="mt-2 flex items-center justify-between gap-3">
                  <p className="truncate font-heading text-sm font-semibold text-white">
                    {t("founder.name")}
                  </p>

                  <Link
                    href="/about-us"
                    className="shrink-0 text-xs font-medium text-white underline-offset-4 transition-colors hover:underline"
                  >
                    {t("founder.readMore")}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
