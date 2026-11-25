import PartnerCard from "./PartnerCard"
import { GroupedPartners } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"

interface Props {
  groups: GroupedPartners[]
}

const PartnersList = async ({ groups }: Props) => {
  const localizedGroups = await Promise.all(
    groups.map(async (group) => ({
      ...group,
      category: await getLocalizedText(group.category),
    }))
  )

  return (
    <div className="space-y-10">
      {localizedGroups.map((group) => (
        <section key={group.categoryTag} className="space-y-5">
          <div className="flex items-center justify-between gap-4 border-b pb-3">
            <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
              {group.category}
            </h2>

            <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              {group.count} Partners
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {group.partners.map((partner) => (
              <PartnerCard key={partner.id} partner={partner} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export default PartnersList