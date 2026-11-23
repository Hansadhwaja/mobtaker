"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"

import { Link } from "@/i18n/navigation"
import type { ForgotPasswordFormValues } from "@/schemas/auth"

import ForgotPasswordForm from "./Form/ForgotPasswordForm"

import { forgotPassword } from "@/lib/api/client/auth"
import { toast } from "@/components/ui/toast"
import { getErrorMessage } from "@/utils/errors"

const ForgotPasswordSection = () => {
  const t = useTranslations("auth.forgotPassword")

  const [isLoading, setIsLoading] = useState(false)

  const handleForgotPassword = async (values: ForgotPasswordFormValues) => {
    try {
      setIsLoading(true)

      const response = await forgotPassword(values)

      toast.add({
        type: "success",
        description: response.message || t("form.success"),
      })
    } catch (error) {
      toast.add({
        type: "error",
        description: getErrorMessage(error, t("form.error")),
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="mx-auto w-full max-w-md space-y-7">
      <div className="space-y-2.5">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {t("title")}
        </h1>

        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("description")}
        </p>
      </div>

      <ForgotPasswordForm
        onSubmit={handleForgotPassword}
        isLoading={isLoading}
      />

      <p className="text-center text-sm text-muted-foreground">
        {t("backToLogin.prefix")}{" "}
        <Link
          href="/login"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          {t("backToLogin.link")}
        </Link>
      </p>
    </section>
  )
}

export default ForgotPasswordSection
