import { getTranslations } from "next-intl/server"
import PartnerCard from "./PartnerCard"
import { partners } from "@/constants/Partners"

const PartnersList = async () => {
  const t = await getTranslations("partners")

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {partners.map((partner) => {
        const item = t.raw(`items.${partner.translationKey}`) as {
          name: string
          category: string
          description: string
        }

        return (
          <PartnerCard
            key={partner.id}
            partner={{
              ...partner,
              ...item,
            }}
          />
        )
      })}
    </div>
  )
}

export default PartnersList
