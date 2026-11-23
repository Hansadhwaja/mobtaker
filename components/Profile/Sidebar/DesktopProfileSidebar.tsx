import { useTranslations } from "next-intl"

import type { AuthUser } from "@/types"
import ProfileUserCard from "./ProfileUserCard"
import ProfileNavigation from "./ProfileNavigation"

interface Props {
  user: AuthUser
}

const DesktopProfileSidebar = ({ user }: Props) => {
  const t = useTranslations("profile.sidebar")

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 rounded-xl border border-border bg-card p-3">
        <ProfileUserCard user={user} />

        <div className="my-2 border-t border-border" />

        <h2 className="px-3 py-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          {t("title")}
        </h2>

        <ProfileNavigation />
      </div>
    </aside>
  )
}

export default DesktopProfileSidebar