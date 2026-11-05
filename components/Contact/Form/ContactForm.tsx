"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FormField } from "@/components/common/Form/FormField"
import Loader from "@/components/common/Loader"

import { contactSchema, type ContactFormValues } from "@/schemas/contact"
import { useTranslations } from "next-intl"

interface Props {
  onSubmit: (values: ContactFormValues) => void | Promise<void>
  isLoading: boolean
}

const ContactForm = ({ onSubmit, isLoading }: Props) => {
  const t = useTranslations("contact.form")

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      subject: "",
      message: "",
    },
  })

  const {
    control,
    handleSubmit,
    formState: { isValid },
    reset,
  } = form

  const onFormSubmit = async (values: ContactFormValues) => {
    try {
      await onSubmit(values)
      reset()
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <FormField
          control={control}
          name="fullName"
          label={t("fields.name.label")}
          render={(field) => (
            <Input {...field} placeholder={t("fields.name.placeholder")} />
          )}
        />

        <FormField
          control={control}
          name="email"
          label={t("fields.email.label")}
          render={(field) => (
            <Input
              {...field}
              type="email"
              placeholder={t("fields.email.placeholder")}
            />
          )}
        />
      </div>

      <FormField
        control={control}
        name="subject"
        label={t("fields.subject.label")}
        render={(field) => (
          <Input {...field} placeholder={t("fields.subject.placeholder")} />
        )}
      />

      <FormField
        control={control}
        name="message"
        label={t("fields.message.label")}
        render={(field) => (
          <Textarea
            {...field}
            placeholder={t("fields.message.placeholder")}
            className="min-h-36 resize-none"
          />
        )}
      />

      <Button type="submit" disabled={!isValid || isLoading} className="w-full">
        {isLoading ? <Loader /> : t("formButton")}
      </Button>
    </form>
  )
}

export default ContactForm
