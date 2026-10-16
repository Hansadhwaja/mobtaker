import {
  Handshake,
  Headset,
  UsersRound,
  Scale,
  Lightbulb,
  ShieldCheck,
} from "lucide-react"
import { getTranslations } from "next-intl/server"

import type { CoreValue } from "@/types/AboutUs"
import ValueCard from "./ValueCard"

const ValueCardList = async () => {
  const t = await getTranslations("about.coreValues.items")

  const coreValues: CoreValue[] = [
    {
      key: "relationships",
      icon: Handshake,
      label: t("relationships.title"),
      description: t("relationships.description"),
    },
    {
      key: "service",
      icon: Headset,
      label: t("service.title"),
      description: t("service.description"),
    },
    {
      key: "partnership",
      icon: UsersRound,
      label: t("partnership.title"),
      description: t("partnership.description"),
    },
    {
      key: "diversity",
      icon: Scale,
      label: t("diversity.title"),
      description: t("diversity.description"),
    },
    {
      key: "opportunity",
      icon: Lightbulb,
      label: t("opportunity.title"),
      description: t("opportunity.description"),
    },
    {
      key: "authenticity",
      icon: ShieldCheck,
      label: t("authenticity.title"),
      description: t("authenticity.description"),
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {coreValues.map((value, index) => (
        <ValueCard key={value.key} value={value} index={index} />
      ))}
    </div>
  )
}

export default ValueCardList
