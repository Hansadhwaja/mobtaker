import { ReactNode } from "react"

import AuthContent from "@/components/Auth/AuthContent"
import TopBanner from "@/components/Layout/Navbar/TopBanner"
import BrandLogo from "@/components/common/Logo/BrandLogo"

interface Props {
  children: ReactNode
}

const AuthLayout = ({ children }: Props) => {
  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-muted/30">
      <TopBanner user={null} logo={<BrandLogo/>} colouredLogo={<BrandLogo isColoured />} />

      <section className="max-container flex min-h-0 flex-1 flex-col overflow-y-auto py-5">
        <div className="grid min-h-full flex-1 overflow-y-auto bg-background shadow-xl sm:rounded-2xl lg:grid-cols-2 lg:rounded-3xl">
          <AuthContent />

          <div className="flex min-h-0 items-center justify-center px-5 py-8 sm:px-8 lg:px-10">
            <div className="w-full max-w-lg">{children}</div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AuthLayout
