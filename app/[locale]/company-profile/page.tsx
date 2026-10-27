import PageHeader from "@/components/common/Header/PageHeader"
import CompanyProfileDetails from "@/components/CompanyProfile/CompanyProfileDetails"
import { getTranslations } from "next-intl/server"

const CompanyProfilePage = async () => {
  const t = await getTranslations("companyProfile")

  return (
    <section className="max-container space-y-5 py-5">
      <PageHeader
        title={t("title")}
        description={t("description")}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), href: "/" },
          { label: t("breadcrumbs.companyProfile") },
        ]}
        align="left"
      />

      <CompanyProfileDetails />
    </section>
  )
}

export default CompanyProfilePage