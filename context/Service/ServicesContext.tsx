"use client"

import { createContext, useContext, type ReactNode } from "react"

import { Service } from "@/types/Services"

type ServicesContextType = {
  services: Service[]
}

const ServicesContext = createContext<ServicesContextType | undefined>(
  undefined
)

type ServicesProviderProps = {
  services: Service[]
  children: ReactNode
}

export const ServicesProvider = ({
  services,
  children,
}: ServicesProviderProps) => {
  return (
    <ServicesContext.Provider value={{ services }}>
      {children}
    </ServicesContext.Provider>
  )
}

export const useServices = () => {
  const context = useContext(ServicesContext)

  if (!context) {
    throw new Error("useServices must be used within ServicesProvider")
  }

  return context
}
