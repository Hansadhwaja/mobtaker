import { fetchData } from "@/lib/api/server"
import { InvestmentResponse } from "@/types"

export const getInvestmentCms = () => {
  return fetchData<InvestmentResponse>("/api/cms/investment")
}
