import UserAvatar from "@/components/common/Avatar/UserAvatar"
import type { AuthUser } from "@/types"

interface Props {
  user: AuthUser
}

const ProfileUserCard = ({ user }: Props) => {
  return (
    <div className="flex min-w-0 items-center gap-3 p-3">
      <UserAvatar
        image={""}
        name={user.fullName}
        className="size-12 lg:size-16"
      />

      <div className="flex min-w-0 flex-1 flex-col items-start justify-center">
        <p
          className="w-full truncate text-sm font-semibold text-foreground"
          title={user.fullName}
          aria-label={user.fullName}
        >
          {user.fullName}
        </p>

        <p
          className="w-full truncate text-xs text-muted-foreground"
          title={user.email}
          aria-label={user.email}
        >
          {user.email}
        </p>
      </div>
    </div>
  )
}

export default ProfileUserCard
