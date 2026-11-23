"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import PasswordInput from "@/components/common/Input/PasswordInput"
import { FormField } from "@/components/common/Form/FormField"
import Loader from "@/components/common/Loader"
import { Link } from "@/i18n/navigation"
import type { LoginFormValues } from "@/schemas/auth"
import { loginSchema } from "@/schemas/auth"

interface Props {
  onSubmit: (values: LoginFormValues) => void | Promise<void>
  isLoading: boolean
}

const LoginForm = ({ onSubmit, isLoading }: Props) => {
  const t = useTranslations("auth.login")

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = form

  const onFormSubmit = async (values: LoginFormValues) => {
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

      <FormField
        control={control}
        name="password"
        label={t("fields.password.label")}
        render={(field) => (
          <PasswordInput
            {...field}
            autoComplete="current-password"
            placeholder={t("fields.password.placeholder")}
            className="h-11"
          />
        )}
      />

      <div className="flex justify-end">
        <Link
          href="/forgot-password"
          className="text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          {t("forgotPassword")}
        </Link>
      </div>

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

export default LoginForm
