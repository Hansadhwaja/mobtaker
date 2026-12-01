import { getPageMetadata } from "@/config/metadata"
import CTASection from "@/components/common/CTA"
import LogoMarquee from "@/components/common/Logo/LogoMarquee"
import CompanyDetails from "@/components/Homepage/Company"
import CompanyCardList from "@/components/Homepage/Company/CompanyCardList"
import CompanyVision from "@/components/Homepage/Company/CompanyVision"
import Hero from "@/components/Homepage/Hero"
import { getHomeCms } from "@/lib/api/server/cms/home"
import ServiceSection from "@/components/Services"
import { getServices } from "@/lib/api/server/cms/service"
import StatsList from "@/components/Homepage/Stats/StatsList"
import CertificatesSection from "@/components/Certificates/CertificatesSection"

export const generateMetadata = () => getPageMetadata("home")

export default async function HomePage() {
  const [homeDataRes, servicesRes] = await Promise.all([
    getHomeCms(),
    getServices(),
  ])

  const homeData = homeDataRes?.data

  const { hero, aboutSectorsSection, purposeSection, keyFiguresSection } =
    homeData

  return (
    <section className="max-container space-y-5 py-5">
      <Hero data={hero} />
      <LogoMarquee />
      <CompanyDetails data={aboutSectorsSection} />
      <CompanyCardList />
      <StatsList data={keyFiguresSection} />
      {servicesRes && <ServiceSection data={servicesRes} limit={6} />}
      <CompanyVision data={purposeSection} />
      <CertificatesSection />
      <CTASection />
    </section>
  )
}
