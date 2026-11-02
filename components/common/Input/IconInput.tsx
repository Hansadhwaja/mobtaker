import { Input } from "@/components/ui/input"
import type { LucideIcon } from "lucide-react"

interface Props {
  Icon: LucideIcon
  placeholder?: string
  defaultValue: string
  onChange: (v: string) => void
}

const IconInput = ({
  Icon,
  placeholder = "Search expenses...",
  defaultValue,
  onChange,
}: Props) => {
  return (
    <div className="relative">
      <Icon
        size={16}
        className="absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground"
      />

      <Input
        placeholder={placeholder}
        className="h-11 rounded-xl ps-9"
        defaultValue={defaultValue}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export default IconInput
