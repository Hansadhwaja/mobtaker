import Image from "next/image"
import { getTranslations } from "next-intl/server"

import { Link } from "@/i18n/navigation"

const FounderCard = async () => {
  const t = await getTranslations("homepage.hero")

  return (
    <div className="absolute end-6 bottom-20 z-20 hidden w-[320px] xl:block xl:w-[350px]">
      <div className="flex items-center gap-4 rounded-xl border border-white/20 bg-[#35101b]/60 p-3 shadow-2xl shadow-black/10 backdrop-blur-xl">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-lg">
          <Image
            src="/images/founder.jpg"
            alt={t("founder.name")}
            fill
            sizes="80px"
            className="object-cover object-center"
          />
        </div>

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
  )
}

export default FounderCard
