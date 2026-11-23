import { ReactNode } from "react"
import Footer from "@/components/Layout/Footer"
import Navbar from "@/components/Layout/Navbar"

interface Props {
  children: ReactNode
}

const RootLayout = async ({ children }: Props) => {
 
  return (
    <main>
      <Navbar  />
      {children}
      <Footer />
    </main>
  )
}

export default RootLayout
