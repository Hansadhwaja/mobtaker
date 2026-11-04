import { getLocale } from "next-intl/server"

import { LocalizedText } from "@/types"

export const getLocalizedText = async (text: LocalizedText) => {
  const locale = (await getLocale()) as keyof LocalizedText

  return text[locale]
}
