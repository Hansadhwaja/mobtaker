import { Link } from "@/i18n/navigation"
import { cn } from "cn"
import Image from "next/image"

interface Props {
  isColoured?: boolean
  size?:string
}

const BrandLogo = ({ isColoured = false,size="h-8" }: Props) => {
  return (
    <Link href="/" aria-label="Mubtaker Group - Home" className="inline-flex">
      <div className="flex items-center gap-2">
        <Image
          src={
            isColoured
              ? "/logo/mobtaker-coloured-logo.png"
              : "/logo/mobtaker-logo.png"
          }
          alt="Mubtaker Group"
          width={180}
          height={60}
          className={cn("w-auto shrink-0 object-contain", size)}
        />

        <p className="shrink-0 text-sm font-bold tracking-[0.12em] sm:text-base hidden md:block">
          MUBTAKER <span className="font-normal">GROUP</span>
        </p>
      </div>
    </Link>
  )
}

export default BrandLogo
