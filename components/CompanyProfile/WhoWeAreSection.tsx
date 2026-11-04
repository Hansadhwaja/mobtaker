import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type {
  CompanyProfileCard,
  WhoWeAreSection as WhoWeAreSectionType,
} from "@/types"
import { getLocalizedText } from "@/utils/language/localization"
import { getLucideIcon } from "@/utils/icons"

interface Props {
  data: WhoWeAreSectionType
}

const WhoWeAreSection = async ({ data }: Props) => {
  const [tagline, title, description1, description2, cards] = await Promise.all(
    [
      getLocalizedText(data.tagline),
      getLocalizedText(data.title),
      getLocalizedText(data.description1),
      getLocalizedText(data.description2),
      Promise.all(
        data.cards.map(async (card: CompanyProfileCard) => ({
          ...card,
          title: await getLocalizedText(card.title),
          description: await getLocalizedText(card.description),
        }))
      ),
    ]
  )

  return (
    <div className="space-y-12">
      {/* Introduction */}
      <div className="max-w-4xl space-y-5">
        <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
          {tagline}
        </p>

        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          {title}
        </h2>

        <div className="space-y-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
          <p>{description1}</p>
          <p>{description2}</p>
        </div>
      </div>

      {/* Company Highlights */}
      <div className="grid gap-5 sm:grid-cols-2">
        {cards.map((card) => {
          const Icon = getLucideIcon(card.icon)

          return (
            <Card
              key={card.id}
              className="rounded-2xl transition-shadow hover:shadow-md"
            >
              <CardHeader>
                <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon aria-hidden="true" className="size-6" />
                </div>

                <CardTitle className="text-xl">{card.title}</CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-sm leading-7 text-muted-foreground">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export default WhoWeAreSection
