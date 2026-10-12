import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, MessageCircle } from "lucide-react"
import { useTranslations } from "next-intl"

const CTASection = () => {
  const t = useTranslations("homepage.cta")

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="relative isolate overflow-hidden rounded-2xl bg-primary sm:rounded-3xl">
        {/* Background image */}
        <Image
          src="/images/vector-1.jpg"
          alt=""
          fill
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent rtl:bg-gradient-to-l" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-16 text-center sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-white/75 uppercase">
            {t("eyebrow")}
          </p>

          <h2 className="text-3xl leading-tight font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t("title")}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
            {t("description")}
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button
              nativeButton={false}
              render={<Link href="/contact" />}
              size="lg"
              className="gap-2 font-semibold"
            >
              {t("primaryCta")}
              <ArrowUpRight className="size-4 rtl:rotate-[-90deg]" />
            </Button>

            <Button
              nativeButton={false}
              render={<Link href="/contact" />}
              size="lg"
              variant="outline"
              className="gap-2 border-white/40 bg-white/10 font-semibold text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
            >
              <MessageCircle className="size-4" />
              {t("secondaryCta")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTASection
