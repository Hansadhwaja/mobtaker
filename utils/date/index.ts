import { format, isValid, parseISO } from "date-fns"

export const formatDate = (date?: string | Date | null) => {
  if (!date) return "N/A"

  const parsedDate = typeof date === "string" ? parseISO(date) : date

  if (!isValid(parsedDate)) return "N/A"

  return format(parsedDate, "dd MMM yyyy")
}