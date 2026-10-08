import LanguageSwitcher from "@/components/LanguageSwitcher"

const TopBanner = () => {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="max-container flex items-center justify-between py-4 sm:py-5">
        <div className="flex flex-1 items-center justify-center">
          <h2 className="text-2xl font-bold tracking-tight">MOBTAKER GROUP</h2>
        </div>

        <LanguageSwitcher />
      </div>
    </section>
  )
}

export default TopBanner
