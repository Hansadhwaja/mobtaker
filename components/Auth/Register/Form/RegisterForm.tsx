"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { FormField } from "@/components/common/Form/FormField"
import PasswordInput from "@/components/common/Input/PasswordInput"
import Loader from "@/components/common/Loader"

import { Link } from "@/i18n/navigation"
import { registerSchema, type RegisterFormValues } from "@/schemas/auth"

interface Props {
  onSubmit: (values: RegisterFormValues) => void | Promise<void>
  isLoading: boolean
}

const RegisterForm = ({ onSubmit, isLoading }: Props) => {
  const t = useTranslations("auth.register")

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      phoneNumber: "",
      companyName: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  })

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = form

  const onFormSubmit = async (values: RegisterFormValues) => {
    try {
      await onSubmit(values)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-3.5">
      {/* Form Fields */}
      <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
        <FormField
          control={control}
          name="name"
          label={t("fields.name.label")}
          render={(field) => (
            <Input
              {...field}
              autoComplete="name"
              placeholder={t("fields.name.placeholder")}
              className="h-11"
            />
          )}
        />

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
          name="phoneNumber"
          label={t("fields.phone.label")}
          required={false}
          render={(field) => (
            <Input
              {...field}
              type="tel"
              autoComplete="tel"
              placeholder={t("fields.phone.placeholder")}
              className="h-11"
            />
          )}
        />

        <FormField
          control={control}
          name="companyName"
          label={t("fields.companyName.label")}
          required={false}
          render={(field) => (
            <Input
              {...field}
              autoComplete="organization"
              placeholder={t("fields.companyName.placeholder")}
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
      </div>

      {/* Terms & Conditions */}
      <FormField
        control={control}
        name="acceptTerms"
        label=""
        required={false}
        render={(field) => (
          <div className="flex items-start gap-2">
            <Checkbox
              id="acceptTerms"
              checked={field.value}
              onCheckedChange={field.onChange}
              className="mt-0.5"
            />

            <label
              htmlFor="acceptTerms"
              className="cursor-pointer text-sm leading-relaxed text-muted-foreground"
            >
              {t("terms.prefix")}{" "}
              <Link
                href="/terms-and-conditions"
                target="_blank"
                className="font-medium text-primary underline underline-offset-4"
              >
                {t("terms.terms")}
              </Link>{" "}
              {t("terms.and")}{" "}
              <Link
                href="/privacy-policy"
                target="_blank"
                className="font-medium text-primary underline underline-offset-4"
              >
                {t("terms.privacy")}
              </Link>
            </label>
          </div>
        )}
      />

      {/* Submit */}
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

export default RegisterForm
