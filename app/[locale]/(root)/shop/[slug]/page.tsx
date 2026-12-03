import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { notFound } from "next/navigation"

import PageHeader from "@/components/common/Header/PageHeader"
import ImageCarousel from "@/components/common/Image/ImageCarousel"
import ProductDescription from "@/components/Shop/Product/Details/ProductDescription"
import ProductInformation from "@/components/Shop/Product/Details/ProductInformation"
import ProductSpecification from "@/components/Shop/Product/Details/ProductSpecification"
import RelatedProduct from "@/components/Shop/Product/RelatedProduct"
import { getProductDetails } from "@/lib/api/server/cms/shop"
import { getLocalizedText } from "@/utils/language/localization"
import ProductDetails from "@/components/Shop/Product/Details/ProductDetails"

interface Props {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params

  const [response, t] = await Promise.all([
    getProductDetails(slug),
    getTranslations("productDetailMetadata"),
  ])

  const product = response?.data

  if (!product) {
    return {
      title: t("title"),
      description: t("description"),
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  const name = await getLocalizedText(product.name)

  return {
    title: name,
    description: t("description", { product: name }),
    openGraph: {
      type: "website",
      title: name,
      description: t("description", { product: name }),
    },
    twitter: {
      card: "summary_large_image",
      title: name,
      description: t("description", { product: name }),
    },
  }
}

const ProductDetailsPage = async ({ params }: Props) => {
  const { slug } = await params
  const t = await getTranslations("shop")

  const response = await getProductDetails(slug)
  const product = response?.data

  if (!product) {
    notFound()
  }

  const name = await getLocalizedText(product.name)

  return (
    <section className="max-container space-y-10 py-5">
      <PageHeader
        title={name}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), href: "/" },
          { label: t("breadcrumbs.shop"), href: "/shop" },
          { label: name },
        ]}
        align="left"
      />

      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
        <ImageCarousel images={product.images} alt={name} />
        <ProductInformation product={product} />
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
        <ProductDescription product={product} />
        <div className="space-y-6">
          <ProductDetails product={product} />
          <ProductSpecification product={product} />
        </div>
      </div>

      <RelatedProduct />
    </section>
  )
}

export default ProductDetailsPage
