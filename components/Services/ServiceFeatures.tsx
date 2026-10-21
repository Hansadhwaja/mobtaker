"use client"

import { Code2, Handshake, Microscope, ShieldCheck } from "lucide-react"
import { useTranslations } from "next-intl"

const featureIcons = [Microscope, Code2, ShieldCheck, Handshake]

const ServiceFeatures = () => {
  const t = useTranslations("services.features")

  const serviceFeatures = t.raw("items") as {
    label: string
    description: string
  }[]

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {serviceFeatures.map((feature, index) => {
          const Icon = featureIcons[index]

          return (
            <article
              key={feature.label}
              className="rounded-2xl border bg-card p-6 transition-shadow hover:shadow-md sm:p-7"
            >
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-6" />
              </div>

              <h3 className="mb-3 text-lg leading-snug font-semibold">
                {feature.label}
              </h3>

              <p className="text-sm leading-7 text-muted-foreground">
                {feature.description}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default ServiceFeatures