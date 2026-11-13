import { ProductDetails } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"
import { getTranslations } from "next-intl/server"

interface Props {
  product: ProductDetails
}

const ProductSpecification = async ({ product }: Props) => {
  const t = await getTranslations("shop.product")

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">
        {t("specifications")}
      </h2>

      <div className="divide-y rounded-xl border">
        {await Promise.all(
          product.specifications.map(async (specification) => {
            const label = await getLocalizedText(specification.label)
            const value = await getLocalizedText(specification.value)

            return (
              <div
                key={specification.id}
                className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <span className="text-sm font-medium text-muted-foreground">
                  {label}
                </span>

                <span className="text-sm font-semibold sm:text-right">
                  {value}
                </span>
              </div>
            )
          })
        )}
      </div>
    </section>
  )
}

export default ProductSpecification
