import { ReactNode } from "react"
import TopBar from "@/components/Layout/Navbar/TopBar"
import Footer from "@/components/Layout/Footer"

interface Props {
  children: ReactNode
}

const RootLayout = ({ children }: Props) => {
  return (
    <main>
      <TopBar />
      {children}
      <Footer />
    </main>
  )
}

export default RootLayout
