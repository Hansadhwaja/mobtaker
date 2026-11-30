import { QuoteResponse } from "@/types"
import { ProfileFormValues } from "@/schemas/profile"
import { putAuth } from "../auth"

export const updateProfile = (data: ProfileFormValues) => {
  return putAuth<QuoteResponse, ProfileFormValues>("/api/auth/profile", data)
}
