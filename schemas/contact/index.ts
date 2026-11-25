import { z } from "zod"

import {
  nameSchema,
  emailSchema,
  subjectSchema,
  messageSchema,
  mobileSchema,
} from "@/schemas/common.schemas"

import { enquiryTypeOptions } from "@/constants/Contact"

export type EnquiryType = (typeof enquiryTypeOptions)[number]["value"]

export const contactSchema = z.object({
  fullName: nameSchema,
  email: emailSchema,
  company: z.string().min(1, "Please enter company name"),
  phone: mobileSchema,
  enquiryType: z.enum(
    enquiryTypeOptions.map((option) => option.value) as [
      EnquiryType,
      ...EnquiryType[],
    ]
  ),
  subject: subjectSchema,
  message: messageSchema,
})

export type ContactFormValues = z.infer<typeof contactSchema>
