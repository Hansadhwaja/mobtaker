"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FormField } from "@/components/common/Form/FormField"
import Loader from "@/components/common/Loader"

import { quoteSchema, type QuoteFormValues } from "@/schemas/quote"
import type { AuthUser, BaseColor, Product } from "@/types"
import { cn } from "cn"
import { primaryButtonClasses } from "@/constants/Company"

interface Props {
  onSubmit: (values: QuoteFormValues) => void | Promise<void>
  isLoading: boolean
  baseColor: BaseColor
  user: AuthUser | null
  product: Product | null
}

const RequestQuoteForm = ({
  product,
  onSubmit,
  isLoading,
  baseColor,
  user,
}: Props) => {
  const t = useTranslations("shop.quote")

  const requiresLicenceNumber = Boolean(product?.mohRegistrationNo)

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    mode: "onChange",
    defaultValues: {
      fullName: user?.fullName ?? "",
      companyName: user?.companyName ?? "",
      businessEmail: user?.email ?? "",
      phoneNumber: user?.phoneNumber ?? "",
      jobTitle: "",
      city: "",
      quantity: 1,
      additionalRequirements: "",
      licenceNumber: "",
      requiresLicenceNumber,
    },
  })

  const {
    control,
    handleSubmit,
    formState: { isValid },
    reset,
  } = form

  const onFormSubmit = async (values: QuoteFormValues) => {
    try {
      await onSubmit(values)
      reset()
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-5">
      {/* Personal & Company Information */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          control={control}
          name="fullName"
          label={t("name")}
          render={(field) => (
            <Input
              {...field}
              placeholder={t("namePlaceholder")}
              autoComplete="name"
            />
          )}
        />

        <FormField
          control={control}
          name="companyName"
          label={t("company")}
          render={(field) => (
            <Input
              {...field}
              placeholder={t("companyPlaceholder")}
              autoComplete="organization"
            />
          )}
        />

        <FormField
          control={control}
          name="businessEmail"
          label={t("email")}
          render={(field) => (
            <Input
              {...field}
              type="email"
              placeholder={t("emailPlaceholder")}
              autoComplete="email"
            />
          )}
        />

        <FormField
          control={control}
          name="phoneNumber"
          label={t("phone")}
          render={(field) => (
            <Input
              {...field}
              type="tel"
              placeholder={t("phonePlaceholder")}
              autoComplete="tel"
            />
          )}
        />

        <FormField
          control={control}
          name="jobTitle"
          label={t("jobTitle")}
          render={(field) => (
            <Input
              {...field}
              placeholder={t("jobTitlePlaceholder")}
              autoComplete="organization-title"
            />
          )}
        />

        <FormField
          control={control}
          name="city"
          label={t("city")}
          render={(field) => (
            <Input
              {...field}
              placeholder={t("cityPlaceholder")}
              autoComplete="address-level2"
            />
          )}
        />

        {/* Licence Number - Required only for MOH registered products */}
        {requiresLicenceNumber && (
          <FormField
            control={control}
            name="licenceNumber"
            label={t("licenceNumber")}
            render={(field) => (
              <Input
                {...field}
                placeholder={t("licenceNumberPlaceholder")}
                autoComplete="off"
                required
              />
            )}
          />
        )}

        {/* Quantity */}
        <FormField
          control={control}
          name="quantity"
          label={t("quantity")}
          render={(field) => (
            <Input
              {...field}
              type="number"
              min={1}
              onChange={(event) => field.onChange(event.target.valueAsNumber)}
              placeholder={t("quantityPlaceholder")}
            />
          )}
        />
      </div>
      {/* Additional Requirements */}
      <FormField
        control={control}
        name="additionalRequirements"
        label={t("message")}
        render={(field) => (
          <Textarea
            {...field}
            placeholder={t("messagePlaceholder")}
            className="min-h-28 resize-none"
          />
        )}
      />

      {/* Submit */}
      <Button
        type="submit"
        disabled={!isValid || isLoading}
        className={cn("w-full", primaryButtonClasses[baseColor])}
      >
        {isLoading ? <Loader /> : t("submit")}
      </Button>
    </form>
  )
}

export default RequestQuoteForm
