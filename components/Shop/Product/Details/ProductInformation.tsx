import { ProductDetails } from "@/types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowUpRight } from "lucide-react"
import { getLocalizedText } from "@/utils/language/localization"
import RequestQuoteModal from "../../Modal/RequestQuoteModal"
import { primaryButtonClasses } from "@/constants/Company"
import { cn } from "cn"
import { getCurrentUser } from "@/lib/api/server/auth"
import { Link } from "@/i18n/navigation"
import { getTranslations } from "next-intl/server"

interface Props {
  product: ProductDetails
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

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">{brand}</p>
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          {name}
        </h1>

        <p className="text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>

      {/* Badges */}
      {product.badges?.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {product.badges.map(async (badge) => {
            const label = await getLocalizedText(badge)
            return (
              <Badge key={badge.id} variant="secondary" className="px-3 py-1">
                {label}
              </Badge>
            )
          })}
        </div>
      )}

      {user ? (
        <RequestQuoteModal
          product={product}
          productName={name}
          baseColor={"red"}
          user={user}
          trigger={
            <Button
              className={cn(
                "w-full rounded-full px-6",
                primaryButtonClasses["red"]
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
            primaryButtonClasses["red"]
          )}
        >
          {t("loginToRequestPricing")}
          <ArrowUpRight className="ms-2 size-4" />
        </Button>
      )}
    </div>
  )
}

export default ProductInformation
