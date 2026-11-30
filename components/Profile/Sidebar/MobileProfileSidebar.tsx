import { Menu } from "lucide-react"
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

import type { AuthUser } from "@/types"
import { Button } from "@/components/ui/button"

import ProfileUserCard from "./ProfileUserCard"
import ProfileNavigation from "./ProfileNavigation"
import { getTranslations } from "next-intl/server"

interface Props {
  user: AuthUser
}

const MobileProfileSidebar = async ({ user }: Props) => {
  const t = await getTranslations("profile.sidebar")

  return (
    <div className="lg:hidden">
      <Drawer>
        <DrawerTrigger
          render={
            <Button
              variant="outline"
              className="h-auto w-full justify-between p-2"
            />
          }
        >
          <ProfileUserCard user={user} />
          <Menu className="mr-2 size-5 shrink-0 text-muted-foreground" />
        </DrawerTrigger>

        <DrawerContent className="h-full">
          <DrawerHeader>
            <DrawerTitle className="text-left">{t("title")}</DrawerTitle>
          </DrawerHeader>

          <div className="px-3 pb-6">
            <ProfileUserCard user={user} />

            <div className="my-3 border-t border-border" />

            <ProfileNavigation />
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  )
}

export default MobileProfileSidebar
