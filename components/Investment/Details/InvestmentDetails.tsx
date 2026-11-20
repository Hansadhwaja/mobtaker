import Image from "next/image"
import { InvestmentMissionSection } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  data: InvestmentMissionSection
}

const InvestmentDetails = async ({ data }: Props) => {
  const [tagline, title, description] = await Promise.all([
    getLocalizedText(data.tagline),
    getLocalizedText(data.title),
    getLocalizedText(data.description),
  ])

  return (
    <section className="page-container">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Content */}
        <div className="space-y-6">
          <div className="space-y-4">
            <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
              {tagline}
            </p>

            <h2 className="max-w-2xl text-3xl leading-tight font-bold tracking-tight text-foreground sm:text-4xl xl:text-5xl">
              {title}
            </h2>
          </div>

          <p className="text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            {description}
          </p>
        </div>

        {/* Image */}
        <div className="flex min-w-0 items-center justify-center rounded-2xl border bg-muted/20">
          <div className="relative w-full">
            <Image
              src={data.image}
              alt={title}
              width={1200}
              height={900}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-auto max-h-[520px] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default InvestmentDetails
