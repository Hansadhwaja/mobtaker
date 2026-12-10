import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ManagementDivision } from "@/types/AboutUs"
import { getLocalizedText } from "@/utils/language/localization"
import { getImageUrl } from "@/utils/image"

interface Props {
  division: ManagementDivision
}

const ManagementCard = async ({ division }: Props) => {
  const [companyName, description, linkText, members] = await Promise.all([
    getLocalizedText(division.companyName),
    getLocalizedText(division.description),
    getLocalizedText(division.linkText),
    Promise.all(
      division.members.map(async (member) => ({
        ...member,
        name: await getLocalizedText(member.name),
        role: await getLocalizedText(member.role),
        specification: await getLocalizedText(member.specification),
      }))
    ),
  ])

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg">
      <div className="border-b border-border p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <span className="text-sm font-bold">{division.badge}</span>
          </div>

          <Image
            src={getImageUrl(division.logoUrl)}
            alt={companyName}
            width={150}
            height={60}
            className="max-h-12 w-auto object-contain"
          />
        </div>

        <h3 className="text-lg font-semibold text-foreground">{companyName}</h3>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {description}
        </p>

        <Button
          variant="link"
          className="mt-3 h-auto p-0"
          nativeButton={false}
          render={
            <a
              href={division.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {linkText}
              <ArrowUpRight className="ml-1 size-4" />
            </a>
          }
        />
      </div>

      <div className="p-6">
        <h4 className="mb-4 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Team
        </h4>

        <div className="space-y-4">
          {members.map((member) => (
            <div
              key={member.id}
              className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-muted/50"
            >
              <div className="relative size-12 shrink-0 overflow-hidden rounded-full bg-muted ring-2 ring-border transition-all duration-300 group-hover:ring-primary/50">
                <Image
                  src={getImageUrl(member.image)}
                  alt={member.name}
                  fill
                  sizes="48px"
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {member.name}
                </p>

                <p className="text-xs font-medium text-primary">
                  {member.specification}
                </p>

                <p className="text-xs text-muted-foreground">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

export default ManagementCard
