import { Badge } from "@/components/ui/badge"
import { statusConfig } from "@/config/status"
import { cn } from "@/lib/utils"
import { Status } from "@/types"
import { getTranslations } from "next-intl/server"

type StatusBadgeProps = {
  status: Status
  className?: string
}

const StatusBadge = async ({ status, className }: StatusBadgeProps) => {
  const t = await getTranslations("status")
  const { color } = statusConfig[status] ?? {
    color: "bg-gray-500/10 text-gray-600 border-gray-500/20",
  }

  return (
    <Badge
      variant="outline"
      className={cn("shrink-0 text-xs font-medium", color, className)}
    >
      {t(status)}
    </Badge>
  )
}

export default StatusBadge
