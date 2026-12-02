"use client"

import { User, FileText, LogOut } from "lucide-react"
import { useTranslations } from "next-intl"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import UserAvatar from "@/components/common/Avatar/UserAvatar"
import { Link, useRouter } from "@/i18n/navigation"
import type { AuthUser } from "@/types"
import { logout } from "@/lib/api/client/auth"
import { getErrorMessage } from "@/utils/errors"
import { toast } from "@/components/ui/toast"

interface ProfileMenuProps {
  user: AuthUser
}

const ProfileMenu = ({ user }: ProfileMenuProps) => {
  const router = useRouter()

  const t = useTranslations("profile.profileMenu")
  const tLogout = useTranslations("auth.logout")

  const handleLogout = async () => {
    try {
      const response = await logout()

      toast.add({
        type: "success",
        description: response.message || tLogout("form.success"),
      })

      router.replace("/")
      router.refresh()
    } catch (error) {
      toast.add({
        type: "error",
        description: getErrorMessage(error, tLogout("form.error")),
      })
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <UserAvatar name={user.fullName} className="size-9" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="font-normal">
            <div className="flex max-w-[200px] min-w-0 flex-col gap-1">
              <span
                className="truncate text-sm font-semibold"
                title={user.fullName}
                aria-label={user.fullName}
              >
                {user.fullName}
              </span>

              <span
                className="truncate text-xs text-muted-foreground"
                title={user.email}
                aria-label={user.email}
              >
                {user.email}
              </span>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem
            nativeButton={false}
            render={<Link href="/profile" />}
          >
            <User />
            {t("myProfile")}
          </DropdownMenuItem>

          <DropdownMenuItem
            nativeButton={false}
            render={<Link href="/profile/quote-requests" />}
          >
            <FileText />
            {t("myQuoteRequests")}
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem variant="destructive" onClick={handleLogout}>
          <LogOut />
          {t("logout")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default ProfileMenu
