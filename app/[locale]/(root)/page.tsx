import CTASection from "@/components/common/CTA"
import LogoMarquee from "@/components/common/Logo/LogoMarquee"
import CompanyDetails from "@/components/Homepage/Company"
import CompanyCardList from "@/components/Homepage/Company/CompanyCardList"
import CompanyVision from "@/components/Homepage/Company/CompanyVision"
import Hero from "@/components/Homepage/Hero"
import { getHomeCms } from "@/lib/api/cms/home"

export default async function Page() {
  const homeDataRes = await getHomeCms()
  const homeData = homeDataRes?.data
  return (
    <section className="max-container space-y-5 py-5">
      <Hero data={homeData.hero} />
      <LogoMarquee data={homeData.trustedBrands} />
      <CompanyDetails data={homeData.aboutSectorsSection} />
      <CompanyCardList data={homeData.companiesSection} />
      <CompanyVision data={homeData.purposeSection} />
      <CTASection data={homeData.bannerSection} />
    </section>
  )
}
