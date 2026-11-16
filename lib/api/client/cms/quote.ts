import { QuoteResponse } from "@/types"
import { postData } from "@/lib/api/client"
import { QuoteFormValues } from "@/schemas/quote"

export const postQuote = (data: QuoteFormValues & { productId: string }) => {
  return postData<QuoteResponse, QuoteFormValues>("/api/quotes", {
    body: data,
  })
}
