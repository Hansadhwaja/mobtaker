import Image from "next/image"

import { primaryTextClasses } from "@/constants/Company"
import type { Company } from "@/types/Company"

interface CompanyAboutSectionProps {
  eyebrow: string
  title: string
  description: string
  imageSrc: string
  imageAlt: string
  baseColor: Company["baseColor"]
}

const CompanyAboutSection = ({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  baseColor,
}: CompanyAboutSectionProps) => {
  return (
    <section className="grid grid-cols-1 items-center gap-8 py-12 md:grid-cols-2 md:gap-12 lg:gap-16">
      <div className="space-y-5">
        <p
          className={`text-sm font-semibold tracking-widest uppercase ${primaryTextClasses[baseColor]}`}
        >
          {eyebrow}
        </p>

        <h2 className="text-3xl leading-tight font-bold tracking-tight md:text-4xl lg:text-5xl">
          {title}
        </h2>

        <p className="text-base leading-8 text-muted-foreground md:text-lg">
          {description}
        </p>
      </div>

      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </section>
  )
}

export default CompanyAboutSection
