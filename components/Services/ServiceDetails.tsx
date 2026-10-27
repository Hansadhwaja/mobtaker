import { CheckCircle2, ShieldCheck, Target, Truck } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Service } from "@/types/Services"

interface ServiceDetailsProps {
  service: Service
}

const featureIcons = [Target, ShieldCheck, CheckCircle2, Truck]

const ServiceDetails = ({ service }: ServiceDetailsProps) => {
  const { details } = service

  return (
    <section className="space-y-16 py-10 md:space-y-20 md:py-16">
      {/* Overview */}
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-5">
          <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
            {details.eyebrow}
          </p>

          <h2 className="text-3xl leading-tight font-bold tracking-tight text-foreground sm:text-4xl">
            {details.heading}
          </h2>

          <p className="text-base leading-8 text-muted-foreground">
            {details.intro}
          </p>

          <div className="space-y-4">
            {details.overview.map((paragraph, index) => (
              <p
                key={`${index}-${paragraph.slice(0, 20)}`}
                className="text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Features */}
        <Card className="rounded-2xl border-0 bg-muted/40 shadow-none">
          <CardHeader>
            <CardTitle className="text-xl font-semibold sm:text-2xl">
              {details.featuresTitle}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            {details.features.map((feature, index) => {
              const Icon = featureIcons[index % featureIcons.length]

              return (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon aria-hidden="true" className="size-5" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-semibold text-foreground">
                      {feature.title}
                    </h3>

                    <p className="text-sm leading-7 text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>

      {/* Benefits */}
      <div className="space-y-7">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
            {details.benefitsTitle}
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {service.title}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {details.benefits.map((benefit) => (
            <div
              key={benefit}
              className="flex items-start gap-3 rounded-xl border bg-card p-5"
            >
              <CheckCircle2
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-primary"
              />

              <p className="text-sm leading-7 text-muted-foreground">
                {benefit}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-2xl border bg-primary/5 px-6 py-8 sm:px-10 sm:py-10 lg:px-12">
        <div className="max-w-3xl space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {details.ctaTitle}
          </h2>

          <p className="text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            {details.ctaDescription}
          </p>
        </div>
      </div>
    </section>
  )
}

export default ServiceDetails
