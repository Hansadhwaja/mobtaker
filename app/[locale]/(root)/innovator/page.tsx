import { notFound } from "next/navigation"

import CTASection from "@/components/common/CTA"
import LogoMarquee from "@/components/common/Logo/LogoMarquee"
import CompanyAboutSection from "@/components/Companies/CompanyAboutSection"
import CompanyHeroSection from "@/components/Companies/CompanyHero"
import ServiceSection from "@/components/Services"
import { getInnovatorCms } from "@/lib/api/server/cms/innovator"
import { getLocalizedText } from "@/utils/language/localization"
import { getServiceCms } from "@/lib/api/server/cms/service"
import { getPageMetadata } from "@/config/metadata"

export const generateMetadata = () => getPageMetadata("innovator")

const InnovatorCompanyPage = async () => {
  const [innovatorDataRes, servicesCmsRes] = await Promise.all([
    getInnovatorCms(),
    getServiceCms(),
  ])
  const innovatorData = innovatorDataRes?.data
  const servicesCmsData = servicesCmsRes?.data

  if (!innovatorData) notFound()

  const { heroBannerSection, aboutSection, colorTheme } = innovatorData
  const { businessAreasSection } = servicesCmsData

  const [
    logoText,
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
        logoAlt={logoText}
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

      {businessAreasSection && (
        <ServiceSection data={businessAreasSection} limit={6} />
      )}

      <CTASection />
    </section>
  )
}

export default InnovatorCompanyPage
