import CTASection from "@/components/common/CTA"
import LogoMarquee from "@/components/common/Logo/LogoMarquee"
import CompanyAboutSection from "@/components/Companies/CompanyAboutSection"
import CompanyHeroSection from "@/components/Companies/CompanyHero"
import ProductSection from "@/components/Shop/Product/ProductSection"
import { companyDetails } from "@/constants/Company"
import { getTranslations } from "next-intl/server"

const AttractiveCompanyPage = async () => {
  const t = await getTranslations("companies.attractive")

  const company = companyDetails.find((item) => item.id === "attractive")

  if (!company) return null

  return (
    <section className="max-container space-y-5 py-5">
      <CompanyHeroSection
        baseColor={company.baseColor}
        imageSrc={company.heroImg}
        logoSrc={company.horizontalLogo}
        logoAlt={t("imageAlt")}
        title={{
          line1: t("hero.title.line1"),
          line2: t("hero.title.line2"),
        }}
        description={t("description")}
        primaryCta={t("hero.primaryCta")}
        primaryHref={company.link}
        secondaryCta={t("hero.secondaryCta")}
        secondaryHref="/contact"
      />
      <LogoMarquee />
      <CompanyAboutSection
        baseColor={company.baseColor}
        eyebrow={t("about.eyebrow")}
        title={t("about.title")}
        description={t("about.description")}
        imageSrc={company.aboutImg}
        imageAlt={t("about.imageAlt")}
      />
      <ProductSection baseColor={company.baseColor} />
      <CTASection baseColor="blue" />
    </section>
  )
}

export default AttractiveCompanyPage
