import Image from "next/image"
import { getTranslations } from "next-intl/server"

import { Link } from "@/i18n/navigation"

const FounderCard = async () => {
  const t = await getTranslations("homepage.hero")

  return (
    <div className="relative z-20 mx-4 mb-5 sm:mx-8 sm:mb-8 lg:absolute lg:inset-e-8 lg:bottom-8 lg:mx-0 lg:mb-0 lg:w-80 xl:inset-e-12 xl:bottom-12 xl:w-96">
      <div className="flex items-center gap-3 rounded-xl border border-primary-foreground/20 bg-primary/70 p-3 shadow-xl shadow-black/10 backdrop-blur-xl sm:gap-4 sm:p-4">
        {/* Founder image */}
        <div className="relative size-16 shrink-0 overflow-hidden rounded-lg sm:size-20">
          <Image
            src="/images/founder.jpg"
            alt={t("founder.name")}
            fill
            sizes="(max-width: 640px) 64px, 80px"
            className="object-cover object-center"
          />
        </div>

        {/* Founder details */}
        <div className="min-w-0 flex-1 text-start">
          <p className="text-[10px] font-semibold tracking-[0.15em] text-primary-foreground/65 uppercase">
            {t("founder.label")}
          </p>

          <p
            className="mt-1 line-clamp-2 text-xs leading-5 text-primary-foreground/80 sm:text-sm"
            aria-description={t("founder.note")}
          >
            {t("founder.note")}
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <p className="min-w-0 truncate font-heading text-sm font-semibold text-primary-foreground sm:text-base">
              {t("founder.name")}
            </p>

            <Link
              href="/founder"
              className="shrink-0 text-xs font-medium text-primary-foreground underline-offset-4 transition-opacity hover:underline hover:opacity-75"
            >
              {t("founder.readMore")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FounderCard
