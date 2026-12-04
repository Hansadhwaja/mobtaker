import { getCurrentUser } from "@/lib/api/server/auth"
import TopBar from "./TopBar"
import BrandLogo from "@/components/common/Logo/BrandLogo"

const Navbar = async () => {
  const user = await getCurrentUser()

  return (
    <TopBar
      user={user}
      logo={<BrandLogo />}
      colouredLogo={<BrandLogo isColoured />}
    />
  )
}

export default Navbar
