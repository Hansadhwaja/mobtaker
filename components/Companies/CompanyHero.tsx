import Image from "next/image"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import type { Company } from "@/types/Company"
import { primaryButtonClasses, primaryTextClasses } from "@/constants/Company"

interface HeroSectionProps {
  imageSrc: string
  logoSrc: string
  logoAlt: string
  baseColor: Company["baseColor"]
  title: {
    line1: string
    line2: string
  }
  description: string
  primaryCta: string
  primaryHref: string
  secondaryCta: string
  secondaryHref: string
  showPrimaryArrow?: boolean
  children?: React.ReactNode
}

const CompanyHeroSection = ({
  imageSrc,
  logoSrc,
  logoAlt,
  baseColor,
  title,
  description,
  primaryCta,
  primaryHref,
  secondaryCta,
  secondaryHref,
  showPrimaryArrow = true,
  children,
}: HeroSectionProps) => {
  return (
    <section className="relative isolate overflow-hidden rounded-2xl bg-background text-foreground sm:rounded-3xl">
      <Image
        src={imageSrc}
        alt=""
        fill
        priority
        sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1280px) calc(100vw - 4rem), 1280px"
        className="object-cover object-center rtl:-scale-x-100"
      />

      <div className="relative z-10 flex min-h-[520px] flex-col justify-center px-5 py-14 sm:min-h-[600px] sm:px-10 sm:py-20 lg:min-h-[680px] lg:px-16 lg:py-24">
        <div className="max-w-3xl">
          <div className="relative mb-6 h-16 w-40 sm:mb-8 sm:h-20 sm:w-48">
            <Image
              src={logoSrc}
              alt={logoAlt}
              fill
              sizes="(max-width: 640px) 160px, 192px"
              className="object-contain object-left rtl:object-right"
              loading="eager"
            />
          </div>

          <h1 className="max-w-3xl text-4xl leading-[1.12] font-semibold tracking-tight text-black sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="block">{title.line1}</span>

            <span className={`mt-2 block ${primaryTextClasses[baseColor]}`}>
              {title.line2}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-black/75 sm:mt-7 sm:text-base sm:leading-8 lg:text-lg">
            {description}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-9 sm:flex sm:flex-wrap sm:gap-4">
            <Button
              nativeButton={false}
              size="lg"
              className={`h-12 w-full rounded-full px-6 font-semibold shadow-lg transition-colors sm:w-auto sm:px-7 ${primaryButtonClasses[baseColor]}`}
              render={<Link href={primaryHref} />}
            >
              {primaryCta}
              {showPrimaryArrow && (
                <ArrowRight className="ms-2 size-4 rtl:rotate-180" />
              )}
            </Button>

            <Button
              nativeButton={false}
              size="lg"
              variant="outline"
              className="h-12 w-full rounded-full border-black/20 bg-white/70 px-6 font-semibold text-black backdrop-blur-sm transition-colors hover:bg-white sm:w-auto sm:px-7"
              render={<Link href={secondaryHref} />}
            >
              {secondaryCta}
            </Button>
          </div>
        </div>
      </div>

      {children}
    </section>
  )
}

export default CompanyHeroSection
