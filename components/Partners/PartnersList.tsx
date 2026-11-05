import { getTranslations } from "next-intl/server"
import PartnerCard from "./PartnerCard"
import { Partner } from "@/types"

interface Props {
  partners: Partner[]
}

const PartnersList = async ({ partners }: Props) => {
  const t = await getTranslations("partners")

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {partners.map((partner) => {
        return <PartnerCard key={partner.id} partner={partner} />
      })}
    </div>
  )
}

export default PartnersList
