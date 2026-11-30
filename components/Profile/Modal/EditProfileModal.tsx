"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import type { AuthUser } from "@/types"
import type { ProfileFormValues } from "@/schemas/profile"

import ProfileForm from "../Form/ProfileForm"
import { getErrorMessage } from "@/utils/errors"
import { toast } from "@/components/ui/toast"
import { updateProfile } from "@/lib/api/client/cms/profile"
import { Button } from "@/components/ui/button"
import { Pencil } from "lucide-react"
import { useRouter } from "@/i18n/navigation"
import { useTranslations } from "next-intl"

interface EditProfileModalProps {
  user: AuthUser
}

const EditProfileModal = ({ user }: EditProfileModalProps) => {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const router = useRouter()
  const t = useTranslations("profile.edit")

  const handleSubmit = async (values: ProfileFormValues) => {
    setIsLoading(true)

    try {
      await updateProfile(values)

      toast.add({
        type: "success",
        description: t("success"),
      })

      setOpen(false)
      router.refresh()
    } catch (error) {
      toast.add({
        type: "error",
        description: getErrorMessage(error, t("error")),
      })

      throw error
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-9 rounded-full bg-white shadow-sm"
            title={t("trigger")}
            aria-label={t("trigger")}
          >
            <Pencil className="size-4" />
          </Button>
        }
      />

      <DialogContent className="max-h-[95vh] w-full max-w-sm overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            {t("title")}
          </DialogTitle>

          <DialogDescription>
            {t("description")}
          </DialogDescription>
        </DialogHeader>

        <ProfileForm
          initialData={{
            fullName: user.fullName,
            phoneNumber: user.phoneNumber,
            companyName: user.companyName,
          }}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
      </DialogContent>
    </Dialog>
  )
}

export default EditProfileModal