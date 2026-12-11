import { getShopCms } from "@/lib/api/server/cms/shop"
import { getTranslations } from "next-intl/server"
import ProductList from "./ProductList"

const RelatedProduct = async () => {
  const t = await getTranslations("shop.product")

  const response = await getShopCms({})
  const products = response?.data?.headerSection?.products ?? []

  if (!products.length) return null

  return (
    <section className="space-y-6 border-t pt-10">
      <h2 className="text-2xl font-bold tracking-tight">
        {t("relatedProducts")}
      </h2>

      <ProductList products={products} />
    </section>
  )
}

export default RelatedProduct
