import Image from "next/image"

interface Props {
  isColoured?: boolean
}

const BrandLogo = ({ isColoured = false }: Props) => {
  return (
    <div className="flex items-center gap-2">
      <Image
        src={
          isColoured
            ? "/logo/mobtaker-coloured-logo.png"
            : "/logo/mobtaker-logo.png"
        }
        alt="Mobtaker Group"
        width={180}
        height={60}
        className="h-6 w-auto shrink-0 object-contain"
      />

      <p className="shrink-0 text-sm font-bold tracking-[0.12em] sm:text-base">
        MOBTAKER <span className="font-normal">GROUP</span>
      </p>
    </div>
  )
}

export default BrandLogo
