import { getCurrentUser } from "@/lib/api/server/auth"
import TopBar from "./TopBar"

const Navbar = async () => {
  const user = await getCurrentUser()

  return <TopBar user={user} />
}

export default Navbar
