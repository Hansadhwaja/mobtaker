import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { getTranslations } from "next-intl/server"

import type { Company } from "@/types/Company"
import { Button } from "@/components/ui/button"
import { colorClasses } from "@/constants/Company"

type ManagementCardProps = {
  company: Company
}

const ManagementCard = async ({ company }: ManagementCardProps) => {
  const companyT = await getTranslations("companies")
  const managementT = await getTranslations("about.management")

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg">
      <div className="border-b border-border p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div
            className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${colorClasses[company.baseColor]}`}
          >
            <span className="text-sm font-bold">
              {company.id === "projectsInnovator"
                ? "PI"
                : company.id === "attractive"
                  ? "AT"
                  : "MI"}
            </span>
          </div>

          <Image
            src={company.logo}
            alt={companyT(`${company.id}.imageAlt`)}
            width={150}
            height={60}
            className="max-h-12 w-auto object-contain"
          />
        </div>

        <h3 className="text-lg font-semibold text-foreground">
          {companyT(`${company.id}.name`)}
        </h3>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {companyT(`${company.id}.description`)}
        </p>

        <Button
          variant="link"
          className="mt-3 h-auto p-0"
          nativeButton={false}
          render={<Link href={company.link} />}
        >
          {companyT(`${company.id}.shortName`)}
          <ArrowUpRight className="ml-1 size-4" />
        </Button>
      </div>

      <div className="p-6">
        <h4 className="mb-4 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          {managementT("teamHeading")}
        </h4>

        <div className="space-y-4">
          {company.members.map((member) => (
            <div key={member.id} className="flex items-center gap-3">
              <div className="relative size-12 shrink-0 overflow-hidden rounded-full bg-muted">
                <Image
                  src={member.image}
                  alt={managementT(`members.${company.id}.${member.id}.name`)}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {managementT(`members.${company.id}.${member.id}.name`)}
                </p>

                <p className="text-sm text-muted-foreground">
                  {managementT(`members.${company.id}.${member.id}.role`)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

export default ManagementCard
