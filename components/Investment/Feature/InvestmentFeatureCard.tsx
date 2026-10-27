interface InvestmentFeatureCardProps {
  number: string
  title: string
  description: string
}

const InvestmentFeatureCard = ({
  number,
  title,
  description,
}: InvestmentFeatureCardProps) => {
  return (
    <article className="group h-full rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:p-7">
      <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        {number}
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground">
          {title}
        </h3>

        <p className="text-sm leading-7 text-muted-foreground">
          {description}
        </p>
      </div>
    </article>
  )
}

export default InvestmentFeatureCard