import PageHeader from "@/components/common/Header/PageHeader"
import ShopSection from "@/components/Shop/ShopSection"
import { getShopCms } from "@/lib/api/server/cms/shop"
import { getLocalizedText } from "@/utils/language/localization"
import { getTranslations } from "next-intl/server"
import { getPageMetadata } from "@/config/metadata"

export const generateMetadata = () => getPageMetadata("shop")

const ShopPage = async () => {
  const t = await getTranslations("shop")
  const shopCmsRes = await getShopCms()
  const shopCmsData = shopCmsRes?.data

  const { headerSection } = shopCmsData

  const [title, description] = await Promise.all([
    getLocalizedText(headerSection.title),
    getLocalizedText(headerSection.description),
  ])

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

      <ShopSection products={headerSection.products} />
    </section>
  )
}

export default ShopPage
