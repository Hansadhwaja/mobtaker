"use client"

import { FcGoogle } from "react-icons/fc"
import { useTranslations } from "next-intl"

import { Link } from "@/i18n/navigation"
import type { LoginFormValues } from "@/schemas/auth"

import { Button } from "@/components/ui/button"
import LoginForm from "./Form/LoginForm"

const LoginSection = () => {
  const t = useTranslations("auth.login")

  const handleLogin = async (values: LoginFormValues) => {
    // TODO: Connect login API
    console.log(values)
  }

  const handleGoogleLogin = async () => {
    // TODO: Implement Google OAuth
  }

  return (
    <section className="mx-auto w-full max-w-md space-y-7">
      {/* Heading */}
      <div className="space-y-2.5">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {t("title")}
        </h1>

        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("description")}
        </p>
      </div>

      {/* Login Form */}
      <LoginForm onSubmit={handleLogin} isLoading={false} />

      {/* Divider */}
      <div className="relative flex items-center">
        <span className="w-full border-t border-border" />
        <span className="absolute left-1/2 -translate-x-1/2 bg-background px-4 text-xs font-medium tracking-wider text-muted-foreground uppercase">
          {t("or")}
        </span>
      </div>

      {/* Google Login */}
      <Button
        type="button"
        variant="outline"
        onClick={handleGoogleLogin}
        className="h-11 w-full gap-3 border-border font-medium transition-colors hover:border-primary/40 hover:bg-primary/5"
      >
        <FcGoogle className="size-5" />
        {t("googleButton")}
      </Button>

      {/* Register Link */}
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
