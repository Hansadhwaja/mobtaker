"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FormField } from "@/components/common/Form/FormField"
import Loader from "@/components/common/Loader"
import type { ForgotPasswordFormValues } from "@/schemas/auth"
import { forgotPasswordSchema } from "@/schemas/auth"

interface Props {
  onSubmit: (values: ForgotPasswordFormValues) => void | Promise<void>
  isLoading: boolean
}

const ForgotPasswordForm = ({ onSubmit, isLoading }: Props) => {
  const t = useTranslations("auth.forgotPassword")

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
    },
  })

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = form

  const onFormSubmit = async (values: ForgotPasswordFormValues) => {
    try {
      await onSubmit(values)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-5">
      <FormField
        control={control}
        name="email"
        label={t("fields.email.label")}
        render={(field) => (
          <Input
            {...field}
            type="email"
            autoComplete="email"
            placeholder={t("fields.email.placeholder")}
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

export default ForgotPasswordForm
