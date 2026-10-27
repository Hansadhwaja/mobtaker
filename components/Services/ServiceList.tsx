"use client"

import {
  Microscope,
  FlaskConical,
  Stethoscope,
  ShieldCheck,
} from "lucide-react"

import ServiceCard from "./ServiceCard"
import { Service } from "@/types/Services"

const serviceIcons = [Microscope, FlaskConical, Stethoscope, ShieldCheck]

interface Props {
  services: Service[]
}

const ServiceList = ({ services }: Props) => {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = serviceIcons[index]

          return (
            <ServiceCard
              key={service.title}
              icon={Icon}
              slug={service.slug}
              title={service.title}
              description={service.description}
            />
          )
        })}
      </div>
    </section>
  )
}

export default ServiceList
