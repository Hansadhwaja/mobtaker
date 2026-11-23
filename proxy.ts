import { NextRequest, NextResponse } from "next/server"
import createMiddleware from "next-intl/middleware"
import { routing } from "./i18n/routing"

const handleI18nRouting = createMiddleware(routing)

const AUTH_ROUTES = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
]

const PROTECTED_ROUTES = ["/profile"]

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Detect locale from pathname
  const locale = routing.locales.find(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  )

  const currentLocale = locale ?? routing.defaultLocale

  // Remove locale prefix before checking routes
  const pathnameWithoutLocale = locale
    ? pathname.slice(`/${locale}`.length) || "/"
    : pathname

  const tokenName = process.env.ACCESS_TOKEN
  const token = tokenName ? request.cookies.get(tokenName)?.value : undefined

  const isAuthenticated = Boolean(token)

  const isAuthRoute = AUTH_ROUTES.some(
    (route) =>
      pathnameWithoutLocale === route ||
      pathnameWithoutLocale.startsWith(`${route}/`)
  )

  const isProtectedRoute = PROTECTED_ROUTES.some(
    (route) =>
      pathnameWithoutLocale === route ||
      pathnameWithoutLocale.startsWith(`${route}/`)
  )

  // Redirect authenticated users away from auth pages
  if (isAuthenticated && isAuthRoute) {
    return NextResponse.redirect(new URL(`/${currentLocale}`, request.url))
  }

  // Redirect guests away from protected pages
  if (!isAuthenticated && isProtectedRoute) {
    return NextResponse.redirect(
      new URL(`/${currentLocale}/login`, request.url)
    )
  }

  // Continue with next-intl routing
  return handleI18nRouting(request)
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
}
