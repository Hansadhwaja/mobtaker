"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { FormField } from "@/components/common/Form/FormField"
import Loader from "@/components/common/Loader"

import { contactSchema, type ContactFormValues } from "@/schemas/contact"
import { enquiryTypeOptions } from "@/constants/Contact"
interface Props {
  onSubmit: (values: ContactFormValues) => void | Promise<void>
  isLoading: boolean
}

const ContactForm = ({ onSubmit, isLoading }: Props) => {
  const t = useTranslations("contact.form")
  const enquiryT = useTranslations("contact.enquiryTypes")

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      phone: "",
      enquiryType: "General",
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

        <FormField
          control={control}
          name="company"
          label={t("fields.company.label")}
          render={(field) => (
            <Input {...field} placeholder={t("fields.company.placeholder")} />
          )}
        />

        <FormField
          control={control}
          name="phone"
          label={t("fields.phone.label")}
          render={(field) => (
            <Input {...field} placeholder={t("fields.phone.placeholder")} />
          )}
        />

        <FormField
          control={control}
          name="enquiryType"
          label={t("fields.enquiryType.label")}
          render={(field) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger>
                <SelectValue placeholder={t("fields.enquiryType.placeholder")}>
                  {field.value
                    ? enquiryT(
                        enquiryTypeOptions.find(
                          (option) => option.value === field.value
                        )!.translationKey
                      )
                    : t("fields.enquiryType.placeholder")}
                </SelectValue>
              </SelectTrigger>

              <SelectContent>
                {enquiryTypeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {enquiryT(option.translationKey)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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
