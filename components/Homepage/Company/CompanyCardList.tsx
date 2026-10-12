"use client"

import { useTranslations } from "next-intl"

import CompanyCard from "./CompanyCard"
import { companyDetails } from "@/constants/Company"

const CompanyCardList = () => {
  const t = useTranslations("homepage.companies")

  return (
    <section className="space-y-10 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl space-y-4 text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-primary uppercase">
          {t("eyebrow")}
        </p>

        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          {t("heading")}
        </h2>

        <p className="mx-auto max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
          {t("subtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {companyDetails.map((company) => (
          <CompanyCard key={company.id} company={company} />
        ))}
      </div>
    </section>
  )
}

export default CompanyCardList
