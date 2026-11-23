"use client"

import { User, FileText, LogOut, ChevronDown } from "lucide-react"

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
import { useTranslations } from "next-intl"

interface ProfileMenuProps {
  user: AuthUser
}

const ProfileMenu = ({ user }: ProfileMenuProps) => {
  const router = useRouter()

  const t = useTranslations("auth.logout")

  const handleLogout = async () => {
    try {
      const response = await logout()

      toast.add({
        type: "success",
        description: response.message || t("form.success"),
      })

      router.replace("/")
      router.refresh()
    } catch (error) {
      toast.add({
        type: "error",
        description: getErrorMessage(error, t("form.error")),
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
            <div className="flex flex-col gap-1">
              <span className="text-sm font-semibold">{user.fullName}</span>
              <span className="text-xs text-muted-foreground">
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
            My Profile
          </DropdownMenuItem>

          <DropdownMenuItem
            nativeButton={false}
            render={<Link href="/profile/quote-requests" />}
          >
            <FileText />
            My Quote Requests
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem variant="destructive" onClick={handleLogout}>
          <LogOut />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default ProfileMenu
