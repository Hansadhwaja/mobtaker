import Image from "next/image"

import { FounderProfile } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  data: FounderProfile
}

const FounderHeader = async ({ data }: Props) => {
  const [name, role, subtitle] = await Promise.all([
    getLocalizedText(data.name),
    getLocalizedText(data.role),
    getLocalizedText(data.subtitle),
  ])

  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="flex items-center gap-4">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-muted ring-1 ring-border sm:size-20">
          <Image
            src={data.image}
            alt={name}
            fill
            sizes="(max-width: 640px) 64px, 80px"
            className="object-cover object-center"
          />
        </div>

        <div className="min-w-0 flex-1 text-start">
          <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
            {role}
          </p>

          <h2 className="mt-2 font-heading text-base leading-snug font-semibold text-foreground sm:text-lg">
            {name}
          </h2>

          <div className="mt-2 h-0.5 w-10 rounded-full bg-primary/70" />
        </div>
      </div>

      <div className="mt-5 border-s-2 border-primary/30 ps-4">
        <p className="text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
          {subtitle}
        </p>
      </div>
    </section>
  )
}

export default FounderHeader
