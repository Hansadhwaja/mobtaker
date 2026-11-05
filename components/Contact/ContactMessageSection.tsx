"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"

import ContactForm from "./Form/ContactForm"
import { type ContactFormValues } from "@/schemas/contact"
import { getErrorMessage } from "@/utils/errors"
import { toast } from "@/components/ui/toast"
import { postEnquiry } from "@/lib/api/client/cms/contact"

const ContactMessageSection = () => {
  const t = useTranslations("contact")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (data: ContactFormValues) => {
    try {
      setIsLoading(true)

      const response = await postEnquiry(data)

      toast.add({
        type: "success",
        description: response.message || t("form.success"),
      })
    } catch (error) {
      toast.add({
        type: "error",
        description: getErrorMessage(error, t("form.error")),
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          {t("form.title")}
        </h2>

        <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
          {t("form.description")}
        </p>
      </div>

      <ContactForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  )
}

export default ContactMessageSection
