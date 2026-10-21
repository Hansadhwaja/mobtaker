import CTASection from "@/components/common/CTA"
import LogoMarquee from "@/components/common/Logo/LogoMarquee"
import CompanyAboutSection from "@/components/Companies/CompanyAboutSection"
import CompanyHeroSection from "@/components/Companies/CompanyHero"
import ServiceSection from "@/components/Services"
import { companyDetails } from "@/constants/Company"
import { getTranslations } from "next-intl/server"

const InnovatorCompanyPage = async () => {
  const t = await getTranslations("companies.projectsInnovator")

  const company = companyDetails.find((item) => item.id === "projectsInnovator")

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
        primaryHref="/services"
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
      <ServiceSection limit={3} />
      <CTASection />
    </section>
  )
}

export default InnovatorCompanyPage
