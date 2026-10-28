import { z } from "zod"
import {
  nameSchema,
  emailSchema,
  messageSchema,
  mobileSchema,
} from "@/schemas/common.schemas"

export const quoteSchema = z.object({
  name: nameSchema,
  company: z.string().trim().min(2),
  email: emailSchema,
  phone: mobileSchema,
  quantity: z.number().int().min(1),
  message: messageSchema,
})

export type QuoteFormValues = z.infer<typeof quoteSchema>
