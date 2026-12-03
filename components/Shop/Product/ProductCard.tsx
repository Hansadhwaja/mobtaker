import Image from "next/image"
import { ArrowUpRight, ShieldCheck, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { BaseColor, Product } from "@/types"
import RequestQuoteModal from "../Modal/RequestQuoteModal"
import { cn } from "cn"
import { primaryButtonClasses } from "@/constants/Company"
import { getLocalizedText } from "@/utils/language/localization"
import { Link } from "@/i18n/navigation"
import { getCurrentUser } from "@/lib/api/server/auth"
import { getTranslations } from "next-intl/server"
import { getImageUrl } from "@/utils/image"

interface ProductCardProps {
  product: Product
  baseColor?: BaseColor
}

const ProductCard = async ({ product, baseColor }: ProductCardProps) => {
  const user = await getCurrentUser()
  const t = await getTranslations("shop.product")

  const [brand, name, description, buttonText] = await Promise.all([
    getLocalizedText(product.brand),
    getLocalizedText(product.name),
    getLocalizedText(product.description),
    getLocalizedText(product.buttonText),
  ])

  const color = baseColor ?? "red"

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg">
      <div className="relative aspect-video overflow-hidden bg-muted">
        <Image
          src={getImageUrl(product.image)}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          loading="eager"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{brand}</p>

          <Link
            href={`/shop/${product.slug}`}
            className="text-lg font-semibold hover:text-blue-600 hover:underline"
          >
            {name}
          </Link>

          <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        </div>

        {/* Product Details */}
        <div className="space-y-3 border-t pt-4">
          {product.genericName && (
            <div className="flex items-start justify-between gap-3 text-sm">
              <span className="text-muted-foreground">
                {t("genericName")}
              </span>
              <span className="text-right font-medium">
                {product.genericName}
              </span>
            </div>
          )}

          {product.dosageFormStrength && (
            <div className="flex items-start justify-between gap-3 text-sm">
              <span className="text-muted-foreground">
                {t("dosageFormStrength")}
              </span>
              <span className="text-right font-medium">
                {product.dosageFormStrength}
              </span>
            </div>
          )}

          {product.category && (
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-muted-foreground">
                {t("category")}
              </span>
              <span className="font-medium">{product.category}</span>
            </div>
          )}

          {product.countryOfOrigin && (
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-muted-foreground">
                {t("countryOfOrigin")}
              </span>
              <span className="font-medium">
                {product.countryOfOrigin}
              </span>
            </div>
          )}

          {product.warranty && (
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-muted-foreground">
                {t("warranty")}
              </span>
              <span className="font-medium">{product.warranty}</span>
            </div>
          )}

          {product.mohRegistrationNo && (
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-muted-foreground">
                {t("mohRegistrationNo")}
              </span>
              <span className="font-medium">
                {product.mohRegistrationNo}
              </span>
            </div>
          )}
        </div>

        {/* Certifications */}
        {product.certifications?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {product.certifications.map((certification) => (
              <Badge key={certification} variant="secondary">
                <ShieldCheck className="me-1 size-3" />
                {certification}
              </Badge>
            ))}
          </div>
        )}

        {/* Pricing and Verification */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Tag className="size-4 text-muted-foreground" />
            {product.priceUsd
              ? `$${product.priceUsd}`
              : product.productType === "Quote Only"
                ? t("priceOnRequest")
                : t("contactForPricing")}
          </div>

          {product.verificationRequired && (
            <Badge variant="outline">
              <ShieldCheck className="me-1 size-3" />
              {t("verificationRequired")}
            </Badge>
          )}
        </div>

        {/* CTA */}
        <div className="mt-auto pt-2">
          {user ? (
            <RequestQuoteModal
              product={product}
              productName={name}
              baseColor={color}
              user={user}
              trigger={
                <Button
                  className={cn(
                    "w-full rounded-full px-6",
                    primaryButtonClasses[color]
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
              className={cn(
                "w-full rounded-full px-6",
                primaryButtonClasses[color]
              )}
            >
              {t("loginToRequestPricing")}
              <ArrowUpRight className="ms-2 size-4" />
            </Button>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProductCard