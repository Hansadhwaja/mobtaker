import { z } from "zod"
import {
  nameSchema,
  emailSchema,
  subjectSchema,
  messageSchema,
} from "@/schemas/common.schemas"

export const contactSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  subject: subjectSchema,
  message: messageSchema,
})

export type ContactFormValues = z.infer<typeof contactSchema>
