import { EnquiryResponse } from "@/types"
import { postData } from "@/lib/api/client"
import { ContactFormValues } from "@/schemas/contact"

export const postEnquiry = (data: ContactFormValues) => {
  return postData<EnquiryResponse, ContactFormValues>("/api/enquiries", {
    body: data,
  })
}
