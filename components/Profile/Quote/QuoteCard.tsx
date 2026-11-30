

import { QuoteRequest } from "@/types"
import { formatDate } from "@/utils/date"
import {
  CalendarDays,
  FileText,
  Mail,
  Package,
  ShoppingCart,
} from "lucide-react"
import StatusBadge from "@/components/common/Badge/StatusBadge"
import { getTranslations } from "next-intl/server"

interface QuoteCardProps {
  quote: QuoteRequest
}

const QuoteCard = async ({ quote }: QuoteCardProps) => {
  const t = await getTranslations("quotes")

  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Package className="size-4" />
            <span>{t("card.requestType")}</span>
          </div>

          <h3 className="mt-2 text-base font-semibold text-gray-900 sm:text-lg">
            {quote.productName}
          </h3>

          <p className="mt-1 text-xs text-gray-400">
            {t("card.productId")}: {quote.productId}
          </p>
        </div>

        <StatusBadge status={quote.status} />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 border-t border-gray-100 pt-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="flex items-start gap-3">
          <ShoppingCart className="mt-0.5 size-4 text-gray-400" />
          <div>
            <p className="text-xs text-gray-400">{t("card.quantity")}</p>
            <p className="mt-1 text-sm font-medium text-gray-800">
              {quote.quantity}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Mail className="mt-0.5 size-4 text-gray-400" />
          <div className="min-w-0">
            <p className="text-xs text-gray-400">
              {t("card.businessEmail")}
            </p>
            <p className="mt-1 break-all text-sm font-medium text-gray-800">
              {quote.businessEmail}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <CalendarDays className="mt-0.5 size-4 text-gray-400" />
          <div>
            <p className="text-xs text-gray-400">
              {t("card.requestedOn")}
            </p>
            <p className="mt-1 text-sm font-medium text-gray-800">
              {formatDate(quote.createdAt)}
            </p>
          </div>
        </div>
      </div>

      {quote.additionalRequirements && (
        <div className="mt-5 rounded-xl bg-gray-50 p-4">
          <div className="flex items-center gap-2">
            <FileText className="size-4 text-gray-400" />
            <p className="text-xs font-medium text-gray-500">
              {t("card.additionalRequirements")}
            </p>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-gray-700">
            {quote.additionalRequirements}
          </p>
        </div>
      )}
    </article>
  )
}

export default QuoteCard