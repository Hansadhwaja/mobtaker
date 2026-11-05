import CTASection from "@/components/common/CTA"
import LogoMarquee from "@/components/common/Logo/LogoMarquee"
import CompanyDetails from "@/components/Homepage/Company"
import CompanyCardList from "@/components/Homepage/Company/CompanyCardList"
import CompanyVision from "@/components/Homepage/Company/CompanyVision"
import Hero from "@/components/Homepage/Hero"
import { getHomeCms } from "@/lib/api/server/cms/home"

export default async function HomePage() {
  const homeDataRes = await getHomeCms()
  const homeData = homeDataRes?.data

  const {
    hero,
    trustedBrands,
    aboutSectorsSection,
    companiesSection,
    purposeSection,
  } = homeData

  return (
    <section className="max-container space-y-5 py-5">
      <Hero data={hero} />
      <LogoMarquee data={trustedBrands} />
      <CompanyDetails data={aboutSectorsSection} />
      <CompanyCardList data={companiesSection} />
      <CompanyVision data={purposeSection} />
      <CTASection />
    </section>
  )
}
