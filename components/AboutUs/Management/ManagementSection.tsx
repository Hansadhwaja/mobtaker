import Image from "next/image"
import { getTranslations } from "next-intl/server"

import { companyDetails } from "@/constants/Company"
import ManagementCard from "./ManagementCard"

const ManagementSection = async () => {
  const t = await getTranslations("about.management")

  return (
    <section className="overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-primary uppercase">
            {t("eyebrow")}
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {t("title")}
          </h2>

          <p className="mt-4 leading-7 text-muted-foreground">
            {t("description")}
          </p>
        </div>

        <div className="mx-auto max-w-sm">
          <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
            <div className="relative mx-auto mb-4 size-28 overflow-hidden rounded-full border-4 border-primary/10 bg-muted">
              <Image
                src="/images/founder.jpg"
                alt={t("founder.name")}
                fill
                sizes="112px"
                className="object-cover"
                priority
              />
            </div>

            <p className="text-lg font-semibold text-foreground">
              {t("founder.name")}
            </p>

            <p className="mt-1 text-sm font-medium text-primary">
              {t("founder.role")}
            </p>
          </div>
        </div>

        <div className="mx-auto my-8 h-10 w-px bg-border" />

        <div className="mb-8 text-center">
          <h3 className="text-xl font-semibold text-foreground">
            {t("teamHeading")}
          </h3>
        </div>

        <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {companyDetails.map((company) => (
            <ManagementCard key={company.id} company={company} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ManagementSection
