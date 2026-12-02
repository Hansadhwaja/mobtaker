import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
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

interface ProductCardProps {
  product: Product
  baseColor?: BaseColor
}

const ProductCard = async ({ product, baseColor }: ProductCardProps) => {
  const user = await getCurrentUser()
  const t = await getTranslations("shop.product")
  const [brand, name, description, buttonText, badges] = await Promise.all([
    getLocalizedText(product.brand),
    getLocalizedText(product.name),
    getLocalizedText(product.description),
    getLocalizedText(product.buttonText),
    Promise.all(product.badges.map((badge) => getLocalizedText(badge))),
  ])

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg">
      <div className="relative aspect-video overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          loading="eager"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">{brand}</p>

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

        <div className="flex flex-wrap gap-2">
          {badges.map((badge, index) => (
            <Badge key={product.badges[index].id} variant="outline">
              {badge}
            </Badge>
          ))}
        </div>

        <div className="mt-auto pt-2">
          {user ? (
            <RequestQuoteModal
              product={product}
              productName={name}
              baseColor={baseColor ?? "red"}
              user={user}
              trigger={
                <Button
                  className={cn(
                    "w-full rounded-full px-6",
                    primaryButtonClasses[baseColor ?? "red"]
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
                primaryButtonClasses[baseColor ?? "red"]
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
