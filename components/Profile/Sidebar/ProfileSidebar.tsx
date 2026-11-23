import type { AuthUser } from "@/types"

import DesktopProfileSidebar from "./DesktopProfileSidebar"
import MobileProfileSidebar from "./MobileProfileSidebar"

interface Props {
  user: AuthUser
}

const ProfileSidebar = ({ user }: Props) => {
  return (
    <>
      <DesktopProfileSidebar user={user} />
      <MobileProfileSidebar user={user} />
    </>
  )
}

export default ProfileSidebar