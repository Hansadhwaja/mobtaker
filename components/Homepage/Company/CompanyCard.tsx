"use client"

import Image from "next/image"
import { useTranslations } from "next-intl"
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
import { Company } from "@/types/Company"
import { colorClasses } from "@/constants/Company"
interface CompanyCardProps {
  company: Company
}

const CompanyCard = ({ company }: CompanyCardProps) => {
  const homepageT = useTranslations("homepage.companies")
  const t = useTranslations("companies")
  const colors = colorClasses[company.baseColor]

  return (
    <Card className="group relative flex h-full flex-col items-center overflow-hidden rounded-2xl border-border/60 bg-card text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl">
      {/* Top accent */}
      <div className="absolute inset-x-0 top-0 z-20 h-1 bg-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Bottom wave */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-0 h-10 overflow-hidden ${colors.split(" ")[1]} opacity-70`}
      >
        <svg
          viewBox="0 0 400 100"
          preserveAspectRatio="none"
          className="h-full w-full opacity-20 transition-opacity duration-300 group-hover:opacity-40"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M0 45 C80 100 140 0 220 45 S340 100 400 35 V100 H0 Z" />
        </svg>
      </div>

      <CardHeader className="relative z-10 flex w-full flex-col items-center space-y-5 p-6 sm:p-8">
        <div className="flex size-40 items-center justify-center rounded-md bg-white p-2">
          <Image
            src={company.logo}
            alt={t(`${company.id}.imageAlt`)}
            width={144}
            height={144}
            className="size-36 object-contain"
          />
        </div>

        <CardTitle className="text-xl font-semibold tracking-tight sm:text-2xl">
          {t(`${company.id}.name`)}
        </CardTitle>
      </CardHeader>

      <CardContent className="relative z-10 flex-1 px-6 sm:px-8">
        <p className="text-sm leading-7 text-muted-foreground">
          {t(`${company.id}.description`)}
        </p>
      </CardContent>

      <CardFooter className="relative z-10 justify-center px-6 pt-6 pb-6 sm:px-8 sm:pb-8">
        <Button
          variant="outline"
          className="group/button gap-2 font-semibold"
          nativeButton={false}
          render={
            <Link href={company.link}>
              {homepageT("explore")}
              <ArrowUpRight className="size-4 transition-transform group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5 rtl:rotate-[-90deg]" />
            </Link>
          }
        />
      </CardFooter>
    </Card>
  )
}

export default CompanyCard
