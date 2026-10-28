import Image from "next/image"
import { useTranslations } from "next-intl"
import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { Product } from "@/types/Product"
import RequestQuoteModal from "../Modal/RequestQuoteModal"
import { Company } from "@/types/Company"
import { cn } from "cn"
import { primaryButtonClasses, primaryTextClasses } from "@/constants/Company"

interface ProductCardProps {
  product: Product
  baseColor: Company["baseColor"]
}

const ProductCard = ({ product, baseColor }: ProductCardProps) => {
  const t = useTranslations("shop")

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={t(`products.${product.id}.name`)}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-5 transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">
            {t(`products.${product.id}.brand`)}
          </p>

          <h2 className="text-lg font-semibold">
            {t(`products.${product.id}.name`)}
          </h2>

          <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
            {t(`products.${product.id}.description`)}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {product.certificates.map((certificate) => (
            <span
              key={certificate}
              className="rounded-md border px-2.5 py-1 text-xs font-medium"
            >
              {t(`certificates.${certificate}`)}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-2">
          <RequestQuoteModal
            product={product}
            trigger={
              <Button
                className={cn(
                  "w-full rounded-full px-6",
                  primaryButtonClasses[baseColor]
                )}
              >
                {t("actions.requestQuote")}
                <ArrowUpRight className="ms-2 size-4" />
              </Button>
            }
          />
        </div>
      </div>
    </article>
  )
}

export default ProductCard
