import CTASection from "@/components/common/CTA"
import LogoMarquee from "@/components/common/Logo/LogoMarquee"
import CompanyDetails from "@/components/Homepage/Company"
import CompanyCardList from "@/components/Homepage/Company/CompanyCardList"
import CompanyVision from "@/components/Homepage/Company/CompanyVision"
import Hero from "@/components/Homepage/Hero"

export default function Page() {
  return (
    <section className="max-container space-y-5 py-5">
      <Hero />
      <LogoMarquee />
      <CompanyDetails />
      <CompanyCardList />
      <CompanyVision />
      <CTASection />
    </section>
  )
}
