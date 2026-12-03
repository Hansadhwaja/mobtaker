import { z } from "zod"
import {
  nameSchema,
  emailSchema,
  messageSchema,
  mobileSchema,
} from "@/schemas/common.schemas"

export const quoteSchema = z
  .object({
    fullName: nameSchema,

    companyName: z
      .string()
      .trim()
      .min(2, "Company name must be at least 2 characters")
      .max(100, "Company name cannot exceed 100 characters"),

    businessEmail: emailSchema,
    phoneNumber: mobileSchema,

    quantity: z
      .number()
      .int("Quantity must be a whole number")
      .min(1, "Quantity must be at least 1"),

    jobTitle: z.string().trim().min(1, "Job title is required"),

    city: z.string().trim().min(1, "City is required"),

    licenceNumber: z.string().trim().optional(),

    additionalRequirements: messageSchema,
    requiresLicenceNumber: z.boolean(),
  })
  .superRefine((data, ctx) => {
    if (data.requiresLicenceNumber && !data.licenceNumber) {
      ctx.addIssue({
        code: "custom",
        path: ["licenceNumber"],
        message: "Licence number is required",
      })
    }
  })

export type QuoteFormValues = z.infer<typeof quoteSchema>
