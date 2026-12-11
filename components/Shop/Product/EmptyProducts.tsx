import { SearchX } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EmptyProductsProps {
  title?: string
  description?: string
  onClear?: () => void
}

const EmptyProducts = ({
  title = "No products found",
  description = "We couldn't find any products matching your search or selected filters.",
  onClear,
}: EmptyProductsProps) => {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl border border-dashed bg-muted/20 px-6 py-12 text-center">
      <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-muted">
        <SearchX className="size-7 text-muted-foreground" />
      </div>

      <h3 className="text-lg font-semibold">{title}</h3>

      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        {description}
      </p>

      {onClear && (
        <Button variant="outline" size="sm" className="mt-5" onClick={onClear}>
          Clear filters
        </Button>
      )}
    </div>
  )
}

export default EmptyProducts
