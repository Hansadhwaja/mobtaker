import { ProductsApiResponse } from "@/types"
import { fetchData } from "@/lib/api/server"

export const getShopCms = () => {
  return fetchData<ProductsApiResponse>("/api/cms/shop")
}
