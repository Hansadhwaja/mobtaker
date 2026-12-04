import { Link } from "@/i18n/navigation"
import { getParentCompanyCms } from "@/lib/api/server/cms/company"
import { getLocalizedText } from "@/utils/language/localization"
import { cn } from "cn"
import Image from "next/image"

interface Props {
  isColoured?: boolean
  size?: string
}

const BrandLogo = async ({ isColoured = false, size = "h-8" }: Props) => {
  const parentCompanyRes = await getParentCompanyCms()
  const parentCompanyData = parentCompanyRes.data

  const [websiteName] = await Promise.all([
    getLocalizedText(parentCompanyData.websiteName),
  ])

  return (
    <Link href="/" aria-label={`${websiteName}- Home`} className="inline-flex">
      <div className="flex items-center gap-2">
        <Image
          src={
            isColoured
              ? "/logo/mobtaker-coloured-logo.png"
              : "/logo/mobtaker-logo.png"
          }
          alt={websiteName}
          width={180}
          height={60}
          className={cn("w-auto shrink-0 object-contain", size)}
        />

        <p className="hidden shrink-0 text-sm font-bold tracking-[0.12em] sm:text-base md:block">
          {websiteName}
        </p>
      </div>
    </Link>
  )
}

export default BrandLogo
