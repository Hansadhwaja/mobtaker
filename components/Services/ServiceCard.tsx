import type { LucideIcon } from "lucide-react"
import { ArrowUpRight } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Link } from "@/i18n/navigation"

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  slug: string
}

const ServiceCard = ({
  icon: Icon,
  title,
  description,
  slug,
}: ServiceCardProps) => {
  return (
    <Link
      href={`/services/${slug}`}
      className="group block h-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <Card className="h-full rounded-2xl transition-all duration-300 group-hover:-translate-y-1 group-hover:border-primary/40 group-hover:shadow-lg">
        <CardHeader>
          <div className="mb-2 flex items-center justify-between">
            <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon aria-hidden="true" className="size-6" />
            </div>

            <ArrowUpRight
              aria-hidden="true"
              className="size-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary"
            />
          </div>

          <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-sm leading-7 text-muted-foreground">
            {description}
          </p>
        </CardContent>
      </Card>
    </Link>
  )
}

export default ServiceCard
