import { notFound } from "next/navigation"

import CTASection from "@/components/common/CTA"
import LogoMarquee from "@/components/common/Logo/LogoMarquee"
import CompanyAboutSection from "@/components/Companies/CompanyAboutSection"
import CompanyHeroSection from "@/components/Companies/CompanyHero"
import ProductSection from "@/components/Shop/Product/ProductSection"
import { getAttractiveCms } from "@/lib/api/server/cms/attractive"
import { getLocalizedText } from "@/utils/language/localization"
import { getShopCms } from "@/lib/api/server/cms/shop"
import { getPageMetadata } from "@/config/metadata"

export const generateMetadata = () => getPageMetadata("attractive")

const AttractiveCompanyPage = async () => {
  const [attractiveDataRes, productsSectionRes] = await Promise.all([
    getAttractiveCms(),
    getShopCms({
      division: "Attractive",
    }),
  ])
  const attractiveData = attractiveDataRes?.data
  const productsSectionData = productsSectionRes?.data

  if (!attractiveData) notFound()

  const { heroBannerSection, aboutSection, colorTheme } = attractiveData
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

export default AttractiveCompanyPage
