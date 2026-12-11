import CTASection from "@/components/common/CTA"
import LogoMarquee from "@/components/common/Logo/LogoMarquee"
import CompanyAboutSection from "@/components/Companies/CompanyAboutSection"
import CompanyHeroSection from "@/components/Companies/CompanyHero"
import ProductSection from "@/components/Shop/Product/ProductSection"
import { getMedicsCms } from "@/lib/api/server/cms/medics"
import { getShopCms } from "@/lib/api/server/cms/shop"
import { getLocalizedText } from "@/utils/language/localization"
import { notFound } from "next/navigation"
import { getPageMetadata } from "@/config/metadata"

export const generateMetadata = () => getPageMetadata("medics")

const MedicsCompanyPage = async () => {
  const [medicsDataRes, productsSectionRes] = await Promise.all([
    getMedicsCms(),
    getShopCms({
      division: "Medics Innovator",
    }),
  ])
  const medicsData = medicsDataRes?.data
  const productsSectionData = productsSectionRes?.data

  if (!medicsData) notFound()

  const { heroBannerSection, aboutSection, colorTheme } = medicsData
  const { headerSection } = productsSectionData

  const [
    logoAlt,
    heroTitle,
    heroTitleHighlight,
    heroDescription,
    primaryButtonText,
    secondaryButtonText,
    aboutTagline,
    aboutTitle,
    aboutDescription,
  ] = await Promise.all([
    getLocalizedText(heroBannerSection.logoText),
    getLocalizedText(heroBannerSection.title),
    getLocalizedText(heroBannerSection.titleHighlight),
    getLocalizedText(heroBannerSection.description),
    getLocalizedText(heroBannerSection.primaryButtonText),
    getLocalizedText(heroBannerSection.secondaryButtonText),
    getLocalizedText(aboutSection.tagline),
    getLocalizedText(aboutSection.title),
    getLocalizedText(aboutSection.description),
  ])

  return (
    <section className="max-container space-y-5 py-5">
      <CompanyHeroSection
        baseColor={colorTheme}
        imageSrc={heroBannerSection.backgroundImageUrl}
        logoSrc={heroBannerSection.logoUrl}
        logoAlt={logoAlt}
        title={{
          line1: heroTitle,
          line2: heroTitleHighlight,
        }}
        description={heroDescription}
        primaryCta={primaryButtonText}
        primaryHref={heroBannerSection.primaryButtonUrl}
        secondaryCta={secondaryButtonText}
        secondaryHref={heroBannerSection.secondaryButtonUrl}
      />

      <LogoMarquee />

      <CompanyAboutSection
        baseColor={colorTheme}
        eyebrow={aboutTagline}
        title={aboutTitle}
        description={aboutDescription}
        imageSrc={aboutSection.imageUrl}
        imageAlt={aboutTitle}
      />

      {headerSection && (
        <ProductSection data={headerSection} baseColor={colorTheme} />
      )}

      <CTASection baseColor={colorTheme} />
    </section>
  )
}

export default MedicsCompanyPage
