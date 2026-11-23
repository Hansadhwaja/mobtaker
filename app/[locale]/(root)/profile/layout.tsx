import ProfileSidebar from "@/components/Profile/Sidebar/ProfileSidebar"
import { getCurrentUser } from "@/lib/api/server/auth"
import { ReactNode } from "react"

interface Props {
  children: ReactNode
}

const ProfileLayout = async ({ children }: Props) => {
  const user = await getCurrentUser()

  if (!user) {
    return null
  }
  return (
    <div className="max-container grid grid-cols-1 gap-6 py-5 lg:grid-cols-[260px_1fr] lg:gap-8">
      <ProfileSidebar user={user} />
      <main className="min-w-0">{children}</main>
    </div>
  )
}

export default ProfileLayout
