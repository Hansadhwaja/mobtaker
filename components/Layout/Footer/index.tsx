import Image from "next/image"
import { footerLinks } from "@/constants/Footer"
import { Link } from "@/i18n/navigation"
import BrandLogo from "@/components/common/Logo/BrandLogo"
import { getTranslations } from "next-intl/server"
import {
  getCompaniesCms,
  getParentCompanyCms,
} from "@/lib/api/server/cms/company"
import { getLocalizedText } from "@/utils/language/localization"

const Footer = async () => {
  const t = await getTranslations("common.footer")
  const [companiesCmsRes, parentCompanyRes] = await Promise.all([
    getCompaniesCms(),
    getParentCompanyCms(),
  ])
  const parentCompanyData = parentCompanyRes.data

  const [description] = await Promise.all([
    getLocalizedText(parentCompanyData.shortDescription),
  ])
  const { companies = [] } = companiesCmsRes?.data

  return (
    <footer className="border-t border-border/60 bg-secondary text-secondary-foreground">
      <div className="max-container py-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          {/* Brand and company logos */}
          <div className="flex flex-col gap-6">
            <BrandLogo isColoured />

            <p className="max-w-sm text-base leading-7 text-secondary-foreground/75">
              {description}
            </p>

            <div className="grid grid-cols-3 items-center gap-3 sm:max-w-md">
              {companies.map((company) => (
                <Link
                  href={company.websiteUrl}
                  key={company.id}
                  className="flex h-20 items-center justify-center rounded-lg border border-border/50 bg-white p-3 transition-all duration-200 hover:border-primary/40 hover:shadow-sm"
                >
                  <Image
                    src={company.logoUrl}
                    alt={company.id}
                    width={180}
                    height={90}
                    className="h-auto max-h-14 w-full object-contain"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation links */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            {footerLinks.map((section) => (
              <div key={section.key}>
                <h3 className="mb-5 text-sm font-semibold tracking-wide uppercase">
                  {t(section.key)}
                </h3>

                <ul className="space-y-3">
                  {section.links.map((item) => (
                    <li key={item.key}>
                      <Link
                        href={item.href}
                        className="text-sm text-secondary-foreground/70 transition-colors duration-200 hover:text-primary"
                      >
                        {t(item.key)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-border/60 pt-6">
          <p className="text-sm text-secondary-foreground/65">
            © {new Date().getFullYear()} Innovator Group. {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
