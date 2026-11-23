"use client"

import { useState } from "react"
import { FcGoogle } from "react-icons/fc"
import { useTranslations } from "next-intl"

import { Link, useRouter } from "@/i18n/navigation"
import type { LoginFormValues } from "@/schemas/auth"

import { Button } from "@/components/ui/button"
import LoginForm from "./Form/LoginForm"

import { login } from "@/lib/api/client/auth"
import { toast } from "@/components/ui/toast"
import { getErrorMessage } from "@/utils/errors"

const LoginSection = () => {
  const t = useTranslations("auth.login")
  const router = useRouter()

  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (values: LoginFormValues) => {
    try {
      setIsLoading(true)

      const response = await login(values)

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

  const handleGoogleLogin = async () => {
    // TODO: Implement Google OAuth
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

      <LoginForm onSubmit={handleLogin} isLoading={isLoading} />

      <div className="relative flex items-center">
        <span className="w-full border-t border-border" />
        <span className="absolute left-1/2 -translate-x-1/2 bg-background px-4 text-xs font-medium tracking-wider text-muted-foreground uppercase">
          {t("or")}
        </span>
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={handleGoogleLogin}
        className="h-11 w-full gap-3 border-border font-medium transition-colors hover:border-primary/40 hover:bg-primary/5"
      >
        <FcGoogle className="size-5" />
        {t("googleButton")}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        {t("signup.prefix")}{" "}
        <Link
          href="/register"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          {t("signup.link")}
        </Link>
      </p>
    </section>
  )
}

export default LoginSection
