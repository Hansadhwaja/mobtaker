import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { FounderMessageSection, FounderShowcaseSection } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"
import { Link } from "@/i18n/navigation"

interface Props {
  messageSection: FounderMessageSection
  showcaseSection: FounderShowcaseSection
}

const FounderContent = async ({ messageSection, showcaseSection }: Props) => {
  const [
    eyebrow,
    heading,
    greeting,
    companiesHeading,
    signOff,
    signatureName,
    showcaseLabel,
    showcaseTitle,
    commitmentLabel,
    commitmentTitle,
    commitmentDescription,
    bottomTagline,
  ] = await Promise.all([
    getLocalizedText(messageSection.eyebrow),
    getLocalizedText(messageSection.heading),
    getLocalizedText(messageSection.greeting),
    getLocalizedText(messageSection.companiesHeading),
    getLocalizedText(messageSection.signOff),
    getLocalizedText(messageSection.signatureName),
    getLocalizedText(showcaseSection.label),
    getLocalizedText(showcaseSection.title),
    getLocalizedText(showcaseSection.commitmentCard.label),
    getLocalizedText(showcaseSection.commitmentCard.title),
    getLocalizedText(showcaseSection.commitmentCard.description),
    getLocalizedText(showcaseSection.bottomTagline),
  ])

  const [introParagraphs, closingParagraphs, companies] = await Promise.all([
    Promise.all(messageSection.introParagraphs.map(getLocalizedText)),
    Promise.all(messageSection.closingParagraphs.map(getLocalizedText)),
    Promise.all(
      [...messageSection.companies]
        .filter((company) => company.isActive)
        .sort((a, b) => a.order - b.order)
        .map(async (company) => ({
          id: company.id,
          number: company.numberBadge,
          title: await getLocalizedText(company.name),
          description: await getLocalizedText(company.description),
          linkUrl: company.linkUrl,
        }))
    ),
  ])

  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <div className="max-container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)] lg:gap-16 xl:gap-20">
          {/* Founder message */}
          <div className="min-w-0">
            <div className="mb-8">
              <p className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-primary uppercase sm:text-sm">
                <span className="h-px w-8 bg-primary" />
                {eyebrow}
              </p>

              <h2 className="max-w-3xl text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {heading}
              </h2>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8 lg:p-10">
              <p className="text-lg leading-8 font-semibold text-foreground sm:text-xl">
                {greeting}
              </p>

              <div className="mt-6 space-y-5 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                {introParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Group entities */}
              <div className="mt-8">
                <h3 className="mb-4 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  {companiesHeading}
                </h3>

                <div className="space-y-3">
                  {companies.map((company) => (
                    <a
                      key={company.id}
                      href={company.linkUrl}
                      className={cn(
                        "group flex gap-4 rounded-xl border border-border/80 p-4 transition-colors",
                        "hover:border-primary/25 hover:bg-muted/40 sm:p-5"
                      )}
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-semibold text-primary">
                        {company.number}
                      </span>

                      <div className="min-w-0">
                        <h4 className="font-semibold text-foreground">
                          {company.title}
                        </h4>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground sm:leading-7">
                          {company.description}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-8 space-y-5 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                {closingParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Closing */}
              <div className="mt-8 border-t border-border pt-6">
                <p className="font-heading text-lg font-semibold text-foreground">
                  {signOff}
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  {signatureName}
                </p>
              </div>
            </div>
          </div>

          {/* Visual sidebar */}
          <aside className="lg:sticky lg:top-28">
            <div className="relative">
              <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-muted sm:aspect-5/4 lg:aspect-3/4">
                <Image
                  src={showcaseSection.image}
                  alt={showcaseTitle}
                  fill
                  sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 35vw, 400px"
                  className="object-cover object-center"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                  <p className="text-xs font-semibold tracking-[0.18em] text-white/75 uppercase">
                    {showcaseLabel}
                  </p>

                  <p className="mt-3 max-w-sm text-2xl leading-snug font-semibold sm:text-3xl">
                    {showcaseTitle}
                  </p>
                </div>
              </div>

              {/* Commitment highlight */}
              <Link
                href={showcaseSection.commitmentCard.linkUrl}
                className="group relative mx-4 -mt-6 block rounded-xl border border-border bg-card p-5 shadow-lg transition-colors hover:border-primary/30 sm:mx-6 sm:p-6"
              >
                <p className="text-sm font-medium text-muted-foreground">
                  {commitmentLabel}
                </p>

                <div className="mt-2 flex items-end justify-between gap-3">
                  <p className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
                    {commitmentTitle}
                  </p>

                  <div className="mb-1 flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 rtl:group-hover:-translate-x-1">
                    <ArrowUpRight className="size-5 rtl:-rotate-90" />
                  </div>
                </div>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {commitmentDescription}
                </p>
              </Link>
            </div>

            <p className="mt-6 px-2 text-center text-xs leading-6 text-muted-foreground lg:text-start">
              {bottomTagline}
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default FounderContent
