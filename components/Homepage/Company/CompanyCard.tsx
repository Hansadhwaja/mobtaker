import Image from "next/image"
import { getTranslations } from "next-intl/server"
import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Link } from "@/i18n/navigation"
import { colorClasses, primaryButtonClasses } from "@/constants/Company"
import { CompanyType } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"
import BottomWave from "./BottomWave"
import { cn } from "cn"

interface CompanyCardProps {
  company: CompanyType
}

const CompanyCard = async ({ company }: CompanyCardProps) => {
  const homepageT = await getTranslations("homepage.companies")

  const [name, description] = await Promise.all([
    getLocalizedText(company.name),
    getLocalizedText(company.description),
  ])

  const colors = colorClasses[company.color]
  return (
    <Card className="group relative flex h-full flex-col items-center overflow-hidden rounded-2xl border-border/60 bg-card text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl">
      <div
        className={cn(
          "absolute inset-x-0 top-0 z-20 h-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100",
          primaryButtonClasses[company.color]
        )}
      />

      <BottomWave color={colors.split(" ")[1]} />

      <CardHeader className="relative z-10 flex w-full flex-col items-center space-y-5 p-6 sm:p-8">
        <div className="flex size-40 items-center justify-center rounded-md bg-white p-2">
          <Image
            src={company.logoUrl}
            alt={name}
            width={144}
            height={144}
            className="size-36 object-contain"
          />
        </div>

        <CardTitle className="text-xl font-semibold tracking-tight sm:text-2xl">
          {name}
        </CardTitle>
      </CardHeader>

      <CardContent className="relative z-10 flex-1 px-6 sm:px-8">
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
      </CardContent>

      <CardFooter className="relative z-10 justify-center py-6">
        <Button
          size={"lg"}
          variant="outline"
          className={cn(
            "group/button gap-2 font-semibold",
            primaryButtonClasses[company.color]
          )}
          nativeButton={false}
          render={<Link href={company.websiteUrl} />}
        >
          {homepageT("explore")}
          <ArrowUpRight className="size-4 transition-transform group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5 rtl:-rotate-90" />
        </Button>
      </CardFooter>
    </Card>
  )
}

export default CompanyCard
