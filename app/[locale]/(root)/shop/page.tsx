import PageHeader from "@/components/common/Header/PageHeader"
import ShopSection from "@/components/Shop/ShopSection"
import ShopFilters from "@/components/Shop/Product/Filters"
import { getShopCms } from "@/lib/api/server/cms/shop"
import { getLocalizedText } from "@/utils/language/localization"
import { getTranslations } from "next-intl/server"
import { getPageMetadata } from "@/config/metadata"

type ShopSearchParams = {
  search?: string
  category?: string
  productType?: string
  dosageForm?: string
  manufacturer?: string
}

export const generateMetadata = () => getPageMetadata("shop")

const ShopPage = async ({
  searchParams,
}: {
  searchParams: Promise<ShopSearchParams>
}) => {
  const t = await getTranslations("shop")

  const params = await searchParams

  const activeFilters = Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== undefined && value !== ""
    )
  )

  const hasFilters = Object.keys(activeFilters).length > 0

  const shopCmsRes = await getShopCms(hasFilters ? activeFilters : {})

  const shopCmsData = shopCmsRes?.data
  const { headerSection, filters } = shopCmsData

  const [title, description] = await Promise.all([
    getLocalizedText(headerSection.title),
    getLocalizedText(headerSection.description),
  ])

  const products = headerSection.products

  return (
    <section className="max-container space-y-5 py-5">
      <PageHeader
        title={title}
        description={description}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), href: "/" },
          { label: t("breadcrumbs.shop") },
        ]}
        align="left"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit lg:sticky lg:top-6">
          <ShopFilters filters={filters} />
        </aside>

        <div className="min-w-0">
          <ShopSection products={products} />
        </div>
      </div>
    </section>
  )
}

export default ShopPage
