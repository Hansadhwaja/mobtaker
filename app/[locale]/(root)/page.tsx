import { getPageMetadata } from "@/config/metadata"
import CTASection from "@/components/common/CTA"
import LogoMarquee from "@/components/common/Logo/LogoMarquee"
import CompanyDetails from "@/components/Homepage/Company"
import CompanyCardList from "@/components/Homepage/Company/CompanyCardList"
import CompanyVision from "@/components/Homepage/Company/CompanyVision"
import Hero from "@/components/Homepage/Hero"
import { getHomeCms } from "@/lib/api/server/cms/home"
import ServiceSection from "@/components/Services"
import { getServiceCms } from "@/lib/api/server/cms/service"

export const generateMetadata = () => getPageMetadata("home")

export default async function HomePage() {
  const [homeDataRes, servicesCmsRes] = await Promise.all([
    getHomeCms(),
    getServiceCms(),
  ])

  const homeData = homeDataRes?.data
  const servicesCmsData = servicesCmsRes?.data

  const { hero, aboutSectorsSection, purposeSection } = homeData
  const { businessAreasSection } = servicesCmsData

  return (
    <section className="max-container space-y-5 py-5">
      <Hero data={hero} />
      <LogoMarquee />
      <CompanyDetails data={aboutSectorsSection} />
      <CompanyCardList />
      {businessAreasSection && (
        <ServiceSection data={businessAreasSection} limit={6} />
      )}
      <CompanyVision data={purposeSection} />
      <CTASection />
    </section>
  )
}
