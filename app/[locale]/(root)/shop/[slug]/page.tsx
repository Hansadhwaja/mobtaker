import PageHeader from "@/components/common/Header/PageHeader"
import ImageCarousel from "@/components/common/Image/ImageCarousel"
import ProductDescription from "@/components/Shop/Product/Details/ProductDescription"
import ProductInformation from "@/components/Shop/Product/Details/ProductInformation"
import ProductSpecification from "@/components/Shop/Product/Details/ProductSpecification"
import RelatedProduct from "@/components/Shop/Product/RelatedProduct"
import { getProductDetails } from "@/lib/api/server/cms/shop"
import { getLocalizedText } from "@/utils/language/localization"
import { getTranslations } from "next-intl/server"
import { notFound } from "next/navigation"

interface Props {
  params: Promise<{
    slug: string
  }>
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

      {/* Product Overview */}
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
        <ImageCarousel images={product.images} alt={name} />
        <ProductInformation product={product} />
      </div>

      {/* Description & Specifications */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
        <ProductDescription product={product} />
        <ProductSpecification product={product} />
      </div>

      {/* Related Products */}
      <RelatedProduct />
    </section>
  )
}

export default ProductDetailsPage
