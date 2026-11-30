import PageHeader from "@/components/common/Header/PageHeader"
import QuoteList from "@/components/Profile/Quote/QuoteList"
import { getCurrentProfile } from "@/lib/api/server/auth"
import { getTranslations } from "next-intl/server"

const QuoteRequestsPage = async () => {
  const t = await getTranslations("quotes")
  const profile = await getCurrentProfile()

  if (!profile) {
    return <p>{t("errors.loadFailed")}</p>
  }

  return (
    <section className="max-container space-y-5 py-5">
      <PageHeader
        title={t("title")}
        description={t("description")}
        breadcrumbs={[
          { label: t("breadcrumbs.home"), href: "/" },
          { label: t("breadcrumbs.my-quotes") },
        ]}
        align="left"
      />
      <QuoteList quotes={profile.quoteRequests} />
    </section>
  )
}

export default QuoteRequestsPage
