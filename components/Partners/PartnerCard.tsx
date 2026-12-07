import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

import type { Partner } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface Props {
  partner: Partner
}

const PartnerCard = async ({ partner }: Props) => {
  const [name, category, description, linkText] = await Promise.all([
    getLocalizedText(partner.name),
    getLocalizedText(partner.category),
    getLocalizedText(partner.description),
    getLocalizedText(partner.linkText),
  ])

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <CardHeader>
        <div className="mb-2 flex h-20 items-center justify-center rounded-lg bg-muted/40 p-4">
          <div className="relative h-12 w-full max-w-40">
            <Image
              src={partner.logoUrl}
              alt={`${name} logo`}
              fill
              sizes="160px"
              className="object-contain"
            />
          </div>
        </div>

        <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          {category}
        </span>

        <CardTitle className="pt-2 text-xl tracking-tight">{name}</CardTitle>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="text-sm leading-6 text-muted-foreground">{description}</p>
      </CardContent>

      {partner.websiteUrl && (
        <CardFooter>
          <a
            href={partner.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${linkText} - ${name}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            {linkText}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </CardFooter>
      )}
    </Card>
  )
}

export default PartnerCard
