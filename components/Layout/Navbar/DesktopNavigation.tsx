import { navItems } from "@/constants/Navbar"
import { Link } from "@/i18n/navigation"
import { useTranslations } from "next-intl"

const DesktopNavigation = () => {
  const t = useTranslations("common.nav")
  return (
    <nav className="hidden border-b border-border bg-background md:block">
      <div className="max-container py-3 sm:py-4">
        <div className="flex items-center justify-center gap-6 lg:gap-8">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {t(item.key)}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default DesktopNavigation
