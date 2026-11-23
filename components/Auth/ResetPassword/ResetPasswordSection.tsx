"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { useTranslations } from "next-intl"

import { Link, useRouter } from "@/i18n/navigation"
import type { ResetPasswordFormValues } from "@/schemas/auth"

import ResetPasswordForm from "./Form/ResetPasswordForm"

import { resetPassword } from "@/lib/api/client/auth"
import { toast } from "@/components/ui/toast"
import { getErrorMessage } from "@/utils/errors"

const ResetPasswordSection = () => {
  const t = useTranslations("auth.resetPassword")
  const router = useRouter()
  const searchParams = useSearchParams()

  const token = searchParams.get("token")

  const [isLoading, setIsLoading] = useState(false)

  const handleResetPassword = async (values: ResetPasswordFormValues) => {
    if (!token) {
      toast.add({
        type: "error",
        description: t("invalidToken"),
      })
      return
    }

    try {
      setIsLoading(true)

      const response = await resetPassword({
        ...values,
        token,
      })

      toast.add({
        type: "success",
        description: response.message || t("form.success"),
      })

      router.replace("/login")
    } catch (error) {
      toast.add({
        type: "error",
        description: getErrorMessage(error, t("form.error")),
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (!token) {
    return (
      <section className="mx-auto w-full max-w-md space-y-7">
        <div className="space-y-2.5">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t("invalidToken")}
          </h1>

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("invalidTokenDescription")}
          </p>
        </div>

        <Link
          href="/forgot-password"
          className="inline-flex font-semibold text-primary underline-offset-4 hover:underline"
        >
          {t("requestNewLink")}
        </Link>
      </section>
    )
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

      <ResetPasswordForm onSubmit={handleResetPassword} isLoading={isLoading} />

      <p className="text-center text-sm text-muted-foreground">
        {t("rememberPassword.prefix")}{" "}
        <Link
          href="/login"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          {t("rememberPassword.link")}
        </Link>
      </p>
    </section>
  )
}

export default ResetPasswordSection
