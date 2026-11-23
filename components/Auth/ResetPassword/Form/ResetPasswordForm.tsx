"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { FormField } from "@/components/common/Form/FormField"
import PasswordInput from "@/components/common/Input/PasswordInput"
import Loader from "@/components/common/Loader"
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from "@/schemas/auth"

interface Props {
  onSubmit: (values: ResetPasswordFormValues) => void | Promise<void>
  isLoading: boolean
}

const ResetPasswordForm = ({ onSubmit, isLoading }: Props) => {
  const t = useTranslations("auth.resetPassword")

  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onChange",
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  })

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = form

  const onFormSubmit = async (values: ResetPasswordFormValues) => {
    try {
      await onSubmit(values)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-3.5">
      {/* Form Fields */}

      <FormField
        control={control}
        name="password"
        label={t("fields.password.label")}
        render={(field) => (
          <PasswordInput
            {...field}
            autoComplete="new-password"
            placeholder={t("fields.password.placeholder")}
            className="h-11"
          />
        )}
      />

      <FormField
        control={control}
        name="confirmPassword"
        label={t("fields.confirmPassword.label")}
        render={(field) => (
          <PasswordInput
            {...field}
            autoComplete="new-password"
            placeholder={t("fields.confirmPassword.placeholder")}
            className="h-11"
          />
        )}
      />

      <Button
        type="submit"
        disabled={!isValid || isLoading}
        className="h-11 w-full font-semibold"
      >
        {isLoading ? <Loader /> : t("formButton")}
      </Button>
    </form>
  )
}

export default ResetPasswordForm
