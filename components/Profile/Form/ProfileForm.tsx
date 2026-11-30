"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FormField } from "@/components/common/Form/FormField"
import Loader from "@/components/common/Loader"
import { ProfileFormValues, profileSchema } from "@/schemas/profile"

interface Props {
  initialData: ProfileFormValues
  onSubmit: (values: ProfileFormValues) => void | Promise<void>
  isLoading: boolean
}

const ProfileForm = ({ initialData, onSubmit, isLoading }: Props) => {
  const t = useTranslations("profile.form")

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    mode: "onChange",
    defaultValues: {
      fullName: initialData.fullName || "",
      phoneNumber: initialData.phoneNumber || "",
      companyName: initialData.companyName || "",
    },
  })

  const {
    control,
    handleSubmit,
    formState: { isValid, isDirty },
  } = form

  const onFormSubmit = async (values: ProfileFormValues) => {
    try {
      await onSubmit(values)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          control={control}
          name="fullName"
          label={t("fields.fullName")}
          render={(field) => (
            <Input {...field} placeholder={t("placeholders.fullName")} />
          )}
        />

        <FormField
          control={control}
          name="phoneNumber"
          label={t("fields.phoneNumber")}
          render={(field) => (
            <Input
              {...field}
              type="tel"
              placeholder={t("placeholders.phoneNumber")}
            />
          )}
        />

        <FormField
          control={control}
          name="companyName"
          label={t("fields.companyName")}
          render={(field) => (
            <Input {...field} placeholder={t("placeholders.companyName")} />
          )}
        />
      </div>

      <div className="flex justify-end border-t border-gray-100 pt-5">
        <Button
          type="submit"
          disabled={!isValid || !isDirty || isLoading}
          className="min-w-36"
        >
          {isLoading ? <Loader /> : t("saveChanges")}
        </Button>
      </div>
    </form>
  )
}

export default ProfileForm