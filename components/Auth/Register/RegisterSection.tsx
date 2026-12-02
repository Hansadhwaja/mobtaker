"use client"

import { useTranslations } from "next-intl"

import { Link, useRouter } from "@/i18n/navigation"
import type { RegisterFormValues } from "@/schemas/auth"

import RegisterForm from "./Form/RegisterForm"

import { toast } from "@/components/ui/toast"
import { getErrorMessage } from "@/utils/errors"

import { register } from "@/lib/api/client/auth"
import { useState } from "react"

const RegisterSection = () => {
  const t = useTranslations("auth.register")
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleRegister = async (values: RegisterFormValues) => {
    try {
      setIsLoading(true)
      const response = await register(values)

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
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="mx-auto w-full max-w-lg space-y-5">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {t("title")}
        </h1>

        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("description")}
        </p>
      </div>

      <RegisterForm onSubmit={handleRegister} isLoading={isLoading} />

      <p className="text-center text-sm text-muted-foreground">
        {t("signin.prefix")}{" "}
        <Link
          href="/login"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          {t("signin.link")}
        </Link>
      </p>
    </section>
  )
}

export default RegisterSection
