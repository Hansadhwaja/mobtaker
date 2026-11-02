import PageHeader from "@/components/common/Header/PageHeader"
import ShopSection from "@/components/Shop/ShopSection"
import { getTranslations } from "next-intl/server"

const ShopPage = async () => {
  const t = await getTranslations("shop")

  return (
    <section className="max-container space-y-5 py-5">
      <PageHeader
        title={t("title")}
        description={t("description")}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), href: "/" },
          { label: t("breadcrumbs.shop") },
        ]}
        align="left"
      />

      <ShopSection />
    </section>
  )
}

export default ShopPage
