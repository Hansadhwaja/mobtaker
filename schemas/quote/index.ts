import { z } from "zod"
import {
  nameSchema,
  emailSchema,
  messageSchema,
  mobileSchema,
} from "@/schemas/common.schemas"

export const quoteSchema = z.object({
  fullName: nameSchema,
  companyName: z.string().trim().min(2),
  businessEmail: emailSchema,
  phoneNumber: mobileSchema,
  quantity: z.number().int().min(1),
  additionalRequirements: messageSchema,
})

export type QuoteFormValues = z.infer<typeof quoteSchema>
