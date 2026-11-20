import { ArrowRight, SearchX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import { getTranslations } from "next-intl/server"

export default async function NotFound() {
  const t = await getTranslations("notFoundPage")

  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-primary/10">
        <SearchX className="size-10 text-primary" />
      </div>

      <p className="text-sm font-semibold tracking-widest text-primary uppercase">
        {t("errorCode")}
      </p>

      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {t("title")}
      </h1>

      <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
        {t("description")}
      </p>

      <Button
        nativeButton={false}
        render={<Link href="/" />}
        className="mt-8 gap-2 rounded-lg"
      >
        {t("backHome")}
        <ArrowRight className="size-4 rtl:rotate-180" />
      </Button>
    </main>
  )
}
