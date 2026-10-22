import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { useTranslations } from "next-intl"

import type { Partner, PartnerCardType } from "@/types/Partners"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type PartnerCardProps = {
  partner: PartnerCardType
}

const PartnerCard = ({ partner }: PartnerCardProps) => {
  const t = useTranslations("partners")

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <CardHeader>
        <div className="mb-2 flex h-20 items-center justify-center rounded-lg bg-muted/40 p-4">
          <div className="relative h-12 w-full max-w-40">
            <Image
              src={partner.logo}
              alt={`${partner.name} logo`}
              fill
              sizes="160px"
              className="object-contain"
            />
          </div>
        </div>

        <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          {partner.category}
        </span>

        <CardTitle className="pt-2 text-xl tracking-tight">
          {partner.name}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="text-sm leading-6 text-muted-foreground">
          {partner.description}
        </p>
      </CardContent>

      <CardFooter>
        <a
          href={partner.website}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("visitWebsiteAria", { name: partner.name })}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
        >
          {t("visitWebsite")}
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </CardFooter>
    </Card>
  )
}

export default PartnerCard
