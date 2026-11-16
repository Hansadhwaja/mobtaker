import { EnquiryResponse } from "@/types"
import { postData } from "@/lib/api/client"
import { QuoteFormValues } from "@/schemas/quote"

export const postQuote = (
  data: QuoteFormValues & { productId: string }
) => {
  return postData<EnquiryResponse, QuoteFormValues>("/api/quotes", {
    body: data,
  })
}
