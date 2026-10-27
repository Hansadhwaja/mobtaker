"use client"

import ContactForm from "./Form/ContactForm"
import { type ContactFormValues } from "@/schemas/contact"
import { getErrorMessage } from "@/utils/errors"
import { toast } from "@/components/ui/toast"
import { useTranslations } from "next-intl"

const ContactMessageSection = () => {
  const t = useTranslations("contact")

  const handleSubmit = async (data: ContactFormValues) => {
    try {
      console.log(data)

      toast.add({
        type: "success",
        description: t("form.success"),
      })
    } catch (error) {
      toast.add({
        type: "error",
        description: getErrorMessage(error, t("form.error")),
      })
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

      <ContactForm onSubmit={handleSubmit} isLoading={false} />
    </div>
  )
}

export default ContactMessageSection
