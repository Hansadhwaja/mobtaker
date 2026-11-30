import { z } from "zod"
import { mobileSchema, nameSchema } from "../common.schemas"

export const profileSchema = z.object({
  fullName: nameSchema,
  phoneNumber: mobileSchema,
  companyName: z.string().trim().min(1, "Company name is required"),
})

export type ProfileFormValues = z.infer<typeof profileSchema>
