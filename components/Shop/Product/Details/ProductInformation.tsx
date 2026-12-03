import type { Product } from "@/types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, Tag, ShieldCheck } from "lucide-react"
import { getLocalizedText } from "@/utils/language/localization"
import RequestQuoteModal from "../../Modal/RequestQuoteModal"
import { primaryButtonClasses } from "@/constants/Company"
import { cn } from "cn"
import { getCurrentUser } from "@/lib/api/server/auth"
import { Link } from "@/i18n/navigation"
import { getTranslations } from "next-intl/server"

interface Props {
  product: Product
}

const ProductInformation = async ({ product }: Props) => {
  const user = await getCurrentUser()
  const t = await getTranslations("shop.product")

  const [brand, name, description, buttonText] = await Promise.all([
    getLocalizedText(product.brand),
    getLocalizedText(product.name),
    getLocalizedText(product.description),
    getLocalizedText(product.buttonText),
  ])

  const isQuoteOnly = product.productType === "Quote Only"

  return (
    <div className="space-y-6">
      {/* Product Information */}
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">{brand}</p>

        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          {name}
        </h1>

        <p className="text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>

      {/* Product Type & Verification */}
      <div className="flex flex-wrap gap-2">
        {product.productType && (
          <Badge variant="outline" className="px-3 py-1">
            <Tag className="me-1 size-3.5" />
            {product.productType}
          </Badge>
        )}

        {product.verificationRequired && (
          <Badge variant="secondary" className="px-3 py-1">
            <ShieldCheck className="me-1 size-3.5" />
            {t("verificationRequired")}
          </Badge>
        )}
      </div>

      {/* Pricing */}
      <div className="space-y-1">
        <p className="text-sm text-muted-foreground">{t("pricing")}</p>

        <p className="text-2xl font-bold">
          {product.priceUsd
            ? `$${product.priceUsd}`
            : isQuoteOnly
              ? t("priceOnRequest")
              : t("contactForPricing")}
        </p>
      </div>

      {/* CTA */}
      {user ? (
        <RequestQuoteModal
          product={product}
          productName={name}
          baseColor="red"
          user={user}
          trigger={
            <Button
              className={cn(
                "w-full rounded-full px-6",
                primaryButtonClasses.red
              )}
            >
              {buttonText}
              <ArrowUpRight className="ms-2 size-4" />
            </Button>
          }
        />
      ) : (
        <Button
          nativeButton={false}
          render={<Link href="/login" />}
          className={cn("w-full rounded-full px-6", primaryButtonClasses.red)}
        >
          {t("loginToRequestPricing")}
          <ArrowUpRight className="ms-2 size-4" />
        </Button>
      )}
    </div>
  )
}

export default ProductInformation
