import { ProfileResponse } from "@/types"
import { fetchAuthData } from "../auth"

export async function getAllQuotes(): Promise<ProfileResponse | null> {
  try {
    return await fetchAuthData<ProfileResponse>("/api/auth/my-quotes")
  } catch {
    return null
  }
}
