import Image from "next/image"
import { useTranslations } from "next-intl"

const AuthContent = () => {
  const t = useTranslations("auth.content")

  return (
    <section className="relative hidden h-full overflow-hidden bg-primary text-white lg:flex">
      {/* Background Image */}
      <Image
        src="/images/company-image.jpg"
        alt=""
        fill
        priority
        sizes="50vw"
        className="object-cover"
      />

      {/* Image Overlay */}
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/55" />

      {/* Decorative Elements */}
      <div className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 size-[30rem] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute right-20 bottom-20 size-48 rounded-full border border-white/5" />

      {/* Content */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between px-10 py-10 xl:px-14 xl:py-12">
        <div className="my-auto max-w-xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/15 px-4 py-2 text-xs font-semibold tracking-wider text-white backdrop-blur-md">
            <span className="size-2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
            {t("tagline")}
          </div>

          <h1 className="max-w-lg text-4xl leading-[1.15] font-bold tracking-tight text-white xl:text-5xl 2xl:text-6xl">
            {t("title")}
          </h1>

          <p className="max-w-md text-base leading-relaxed text-white/90 xl:text-lg">
            {t("description")}
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-4 border-t border-white/20 pt-5">
          <p className="text-xs text-white/80">
            {t("copyright", { year: new Date().getFullYear() })}
          </p>

          <span className="text-xs font-medium tracking-[0.2em] text-white/80">
            {t("brand")}
          </span>
        </div>
      </div>
    </section>
  )
}

export default AuthContent
