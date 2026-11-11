import { ReactNode } from "react"

import { ServicesProvider as ServicesContextProvider } from "@/context/Service/ServicesContext"
import { getServices } from "@/lib/api/server/cms/service"

type Props = {
  children: ReactNode
}

const ServicesProvider = async ({ children }: Props) => {
  const response = await getServices()
  const services = response?.data ?? []

  return (
    <ServicesContextProvider services={services}>
      {children}
    </ServicesContextProvider>
  )
}

export default ServicesProvider
