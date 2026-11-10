import Image from "next/image"
import { getBrands } from "@/lib/api/server/cms/partners"
import { getLocalizedText } from "@/utils/language/localization"
import { Link } from "@/i18n/navigation"

const LogoMarquee = async () => {
  const brandsRes = await getBrands()
  const data = brandsRes?.data

  if (!data?.isActive || !data.brands?.length) return null

  const [title, brands] = await Promise.all([
    getLocalizedText(data.tagline),
    Promise.resolve(data.brands),
  ])

  const logos = [...brands, ...brands]

  return (
    <section className="border-y border-border/60 py-8 sm:py-10">
      <div className="max-container">
        <p className="mb-7 text-center text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase sm:mb-9">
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
                  width={120}
                  height={44}
                  className="h-auto max-h-8 w-auto max-w-28 object-contain opacity-50 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 sm:max-w-32"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default LogoMarquee
