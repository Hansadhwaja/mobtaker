import { Link } from "@/i18n/navigation"
import { Button } from "@/components/ui/button"
import { primaryTextClasses } from "@/constants/Company"
import type { Company } from "@/types/Company"

import ProductList from "./ProductList"
import { ProductsHeaderSection } from "@/types"
import { getTranslations } from "next-intl/server"

interface ProductSectionProps {
  data: ProductsHeaderSection
  showAll?: boolean
  limit?: number
  baseColor: Company["baseColor"]
}

const ProductSection = async ({
  data,
  showAll = false,
  limit = 3,
  baseColor,
}: ProductSectionProps) => {
  const t = await getTranslations("shop")

  const products = data?.products ?? []

  const visibleProducts = showAll ? products : products.slice(0, limit)
  const hasMoreProducts = !showAll && visibleProducts.length < products.length

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="mb-8 flex flex-col items-center justify-center gap-3 text-center sm:mb-10">
        <h2
          className={`text-3xl font-bold tracking-tight sm:text-4xl ${primaryTextClasses[baseColor]}`}
        >
          {t("section.title")}
        </h2>

        <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          {t("section.description")}
        </p>
      </div>

      <ProductList products={visibleProducts} baseColor={baseColor} />

      {hasMoreProducts && (
        <div className="mt-8 flex justify-center">
          <Button
            nativeButton={false}
            render={<Link href="/shop" />}
            variant="outline"
            className={`rounded-full px-6 ${primaryTextClasses[baseColor]}`}
          >
            {t("section.viewAll")}
          </Button>
        </div>
      )}
    </section>
  )
}

export default ProductSection
