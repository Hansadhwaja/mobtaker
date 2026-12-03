"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import type { QuoteFormValues } from "@/schemas/quote"
import type { AuthUser, BaseColor, Product } from "@/types"
import RequestQuoteForm from "../Form/RequestQuoteForm"
import { getErrorMessage } from "@/utils/errors"
import { toast } from "@/components/ui/toast"
import type { ReactElement } from "react"
import { postQuote } from "@/lib/api/client/cms/quote"

interface RequestQuoteModalProps {
  product: Product | null
  productName: string
  trigger: ReactElement
  baseColor: BaseColor
  user: AuthUser | null
}

const RequestQuoteModal = ({
  product,
  trigger,
  productName,
  baseColor,
  user,
}: RequestQuoteModalProps) => {
  const t = useTranslations("shop")
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (values: QuoteFormValues) => {
    if (!product) {
      toast.add({
        type: "error",
        description: "Product not found",
      })
      return
    }

    setIsLoading(true)

    try {
      const payload = {
        ...values,
        productId: product.id,
      }

      // TODO: Replace with the RTK Query mutation.
      console.log("Quote request payload:", payload)
      await postQuote(payload)

      toast.add({
        type: "success",
        description: t("quote.success"),
      })

      setOpen(false)
    } catch (error) {
      console.log(error)
      toast.add({
        type: "error",
        description: getErrorMessage(error, t("quote.error")),
      })

      throw error
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger} />

      <DialogContent className="max-h-[95vh] w-full max-w-sm overflow-y-auto sm:max-w-lg md:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            {t("quote.title")}
          </DialogTitle>

          <DialogDescription>{t("quote.description")}</DialogDescription>
        </DialogHeader>

        <div className="rounded-lg border bg-muted/40 p-3">
          <p className="font-medium">{productName}</p>
        </div>

        <RequestQuoteForm
          key={product?.id}
          onSubmit={handleSubmit}
          isLoading={isLoading}
          baseColor={baseColor}
          user={user}
          product={product}
        />
      </DialogContent>
    </Dialog>
  )
}

export default RequestQuoteModal
