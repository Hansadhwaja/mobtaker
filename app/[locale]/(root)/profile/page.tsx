import PageHeader from "@/components/common/Header/PageHeader"
import UserInformation from "@/components/Profile/UserInformation"
import { getCurrentProfile } from "@/lib/api/server/auth"
import { getTranslations } from "next-intl/server"

export default async function ProfilePage() {
  const t = await getTranslations("profile")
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
          { label: t("breadcrumbs.profile") },
        ]}
        align="left"
      />
      <UserInformation user={profile.user} />
    </section>
  )
}
