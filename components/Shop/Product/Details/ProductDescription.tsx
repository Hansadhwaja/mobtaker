import { ProductDetails } from "@/types"
import { getLocalizedText } from "@/utils/language/localization"
import { getTranslations } from "next-intl/server"

interface Props {
  product: ProductDetails
}

const ProductDescription = async ({ product }: Props) => {
  const t = await getTranslations("shop.product")

  const description = await getLocalizedText(product.productDescription)

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">{t("description")}</h2>

      <div
        className="prose prose-neutral dark:prose-invert max-w-none"
        dangerouslySetInnerHTML={{
          __html: description,
        }}
      />
    </section>
  )
}

export default ProductDescription
