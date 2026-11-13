import { Link } from "@/i18n/navigation"


type BreadcrumbItem = {
  label: string
  href?: string
}

type PageHeaderProps = {
  title: string
  description?: string
  breadcrumbs?: BreadcrumbItem[]
  align?: "left" | "center"
  className?: string
}

export default function PageHeader({
  title,
  description,
  breadcrumbs = [],
  align = "left",
  className = "",
}: PageHeaderProps) {
  const alignment =
    align === "center" ? "text-center items-center" : "text-start items-start"

  return (
    <section className={`w-full py-6 ${className}`}>
      <div className="flex w-full flex-col gap-4">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              {breadcrumbs.map((item, index) => (
                <li
                  key={`${item.label}-${index}`}
                  className="flex items-center gap-2"
                >
                  {index > 0 && <span aria-hidden="true">/</span>}

                  {item.href ? (
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={
                        index === breadcrumbs.length - 1 ? "page" : undefined
                      }
                      className="font-medium text-foreground"
                    >
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className={`flex flex-col gap-3 ${alignment}`}>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          {description && (
            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
