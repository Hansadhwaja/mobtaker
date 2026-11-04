import { getTranslations } from "next-intl/server"

import CompanyCard from "./CompanyCard"
import { CompaniesSection } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  data: CompaniesSection
}

const CompanyCardList = async ({ data }: Props) => {
  const t = await getTranslations("homepage.companies")

  const [tagline, title] = await Promise.all([
    getLocalizedText(data.tagline),
    getLocalizedText(data.title),
  ])

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-primary uppercase">
            {tagline}
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {title}
          </h2>

          <p className="mt-4 text-muted-foreground">{t("subtitle")}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.companies.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default CompanyCardList
