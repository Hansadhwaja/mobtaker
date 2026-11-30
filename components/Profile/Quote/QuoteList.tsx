import { QuoteRequest } from "@/types"
import QuoteCard from "./QuoteCard"
import { getTranslations } from "next-intl/server"

interface QuoteListProps {
  quotes: QuoteRequest[]
}

const QuoteList = async ({ quotes }: QuoteListProps) => {
  const t = await getTranslations("quotes")

  if (!quotes?.length) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-12 text-center">
        <h3 className="text-base font-semibold text-gray-900">
          {t("empty.title")}
        </h3>
        <p className="mt-2 text-sm text-gray-500">{t("empty.description")}</p>
      </div>
    )
  }

  console.log(quotes)
  return (
    <div className="space-y-4">
      {quotes.map((quote) => (
        <QuoteCard key={quote._id} quote={quote} />
      ))}
    </div>
  )
}

export default QuoteList
