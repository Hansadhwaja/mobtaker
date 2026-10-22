import Image from "next/image"
import { getTranslations } from "next-intl/server"

const logos = [
  { name: "Company-1", src: "/company-logos/company-logo-1.png" },
  { name: "Company-2", src: "/company-logos/company-logo-2.png" },
  { name: "Company-3", src: "/company-logos/company-logo-3.png" },
  { name: "Company-4", src: "/company-logos/company-logo-4.png" },
  { name: "Company-5", src: "/company-logos/company-logo-5.png" },
  { name: "Company-6", src: "/company-logos/company-logo-6.png" },
]

const LogoMarquee = async () => {
  const t = await getTranslations("logoMarquee")

  return (
    <section className="border-y border-border/60 py-8 sm:py-10">
      <div className="max-container">
        <p className="mb-7 text-center text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase sm:mb-9">
          {t("title")}
        </p>

        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="pointer-events-none absolute inset-y-0 start-0 z-10 w-12 bg-linear-to-r from-background to-transparent sm:w-20 rtl:bg-linear-to-l" />
          <div className="pointer-events-none absolute inset-y-0 end-0 z-10 w-12 bg-linear-to-l from-background to-transparent sm:w-20 rtl:bg-linear-to-r" />

          <div className="group animate-marquee flex w-max hover:[animation-play-state:paused]">
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={`${logo.name}-${index}`}
                className="mx-6 flex h-14 w-28 shrink-0 items-center justify-center sm:mx-10 sm:w-36"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={120}
                  height={44}
                  className="h-auto max-h-8 w-auto max-w-28 object-contain opacity-50 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 sm:max-w-32"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default LogoMarquee
