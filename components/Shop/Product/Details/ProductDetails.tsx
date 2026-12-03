import { Badge } from "@/components/ui/badge"
import { Product } from "@/types"
import { Globe } from "lucide-react"
import { getTranslations } from "next-intl/server"

interface Props {
  product: Product
}

const ProductDetails = async ({ product }: Props) => {
  const t = await getTranslations("shop.product")
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">
        {t("productDetails")}
      </h2>
      <div className="rounded-xl border bg-card p-4 space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {product.genericName && (
            <div>
              <p className="text-sm text-muted-foreground">
                {t("genericName")}
              </p>
              <p className="font-medium">{product.genericName}</p>
            </div>
          )}

          {product.dosageFormStrength && (
            <div>
              <p className="text-sm text-muted-foreground">
                {t("dosageFormStrength")}
              </p>
              <p className="font-medium">{product.dosageFormStrength}</p>
            </div>
          )}

          {product.category && (
            <div>
              <p className="text-sm text-muted-foreground">{t("category")}</p>
              <p className="font-medium">{product.category}</p>
            </div>
          )}

          {product.division && (
            <div>
              <p className="text-sm text-muted-foreground">{t("division")}</p>
              <p className="font-medium">{product.division}</p>
            </div>
          )}

          {product.countryOfOrigin && (
            <div>
              <p className="text-sm text-muted-foreground">
                {t("countryOfOrigin")}
              </p>
              <p className="flex items-center gap-2 font-medium">
                <Globe className="size-4 text-muted-foreground" />
                {product.countryOfOrigin}
              </p>
            </div>
          )}

          {product.warranty && (
            <div>
              <p className="text-sm text-muted-foreground">{t("warranty")}</p>
              <p className="font-medium">{product.warranty}</p>
            </div>
          )}

          {product.mohRegistrationNo && (
            <div>
              <p className="text-sm text-muted-foreground">
                {t("mohRegistrationNo")}
              </p>
              <p className="font-medium">{product.mohRegistrationNo}</p>
            </div>
          )}
        </div>

        {product.certifications?.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              {t("certifications")}
            </p>

            <div className="flex flex-wrap gap-2">
              {product.certifications.map((certification) => (
                <Badge
                  key={certification}
                  variant="outline"
                  className="px-3 py-1"
                >
                  {certification}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default ProductDetails
