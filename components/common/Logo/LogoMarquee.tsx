import Image from "next/image"

import { Link } from "@/i18n/navigation"
import { getBrands } from "@/lib/api/server/cms/partners"
import { getLocalizedText } from "@/utils/language/localization"

const LogoMarquee = async () => {
  const brandsRes = await getBrands()
  const data = brandsRes?.data

  if (!data?.isActive || !data.brands?.length) return null

  const title = await getLocalizedText(data.tagline)

  const logos = [...data.brands, ...data.brands]

  return (
    <section className="space-y-8 border-y border-border/60 page-container">
      <p className="text-center text-base font-semibold tracking-[0.2em] text-muted-foreground uppercase">
        {title}
      </p>

      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 start-0 z-10 w-12 bg-linear-to-r from-background to-transparent sm:w-20 rtl:bg-linear-to-l" />

        <div className="pointer-events-none absolute inset-y-0 end-0 z-10 w-12 bg-linear-to-l from-background to-transparent sm:w-20 rtl:bg-linear-to-r" />

        {/* Logo marquee */}
        <div className="group animate-marquee flex w-max hover:[animation-play-state:paused]">
          {logos.map((logo, index) => (
            <Link
              href={logo.websiteUrl}
              key={`${logo.id}-${index}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-6 flex h-14 w-28 shrink-0 items-center justify-center sm:mx-10 sm:w-36"
            >
              <Image
                src={logo.logoUrl}
                alt={logo.name}
                width={160}
                height={60}
                className="h-auto max-h-12 w-auto max-w-40 object-contain opacity-50 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 sm:max-w-32"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LogoMarquee