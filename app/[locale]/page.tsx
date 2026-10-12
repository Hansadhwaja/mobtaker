import CompanyDetails from "@/components/Homepage/Company"
import CompanyCardList from "@/components/Homepage/Company/CompanyCardList"
import CompanyVision from "@/components/Homepage/Company/CompanyVision"
import CTASection from "@/components/Homepage/CTA"
import Hero from "@/components/Homepage/Hero"
import LogoMarquee from "@/components/Homepage/Hero/LogoMarquee"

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
