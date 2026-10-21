import type { LucideIcon } from "lucide-react"

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
}

const ServiceCard = ({ icon: Icon, title, description }: ServiceCardProps) => {
  return (
    <article className="rounded-2xl border bg-card p-6 transition-shadow hover:shadow-md">
      <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="size-6" />
      </div>

      <h3 className="mb-3 text-lg font-semibold">{title}</h3>

      <p className="text-sm leading-7 text-muted-foreground">{description}</p>
    </article>
  )
}

export default ServiceCard
