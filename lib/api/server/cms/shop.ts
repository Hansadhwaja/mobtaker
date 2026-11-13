import { ProductsApiResponse, ProductDetailsApiResponse } from "@/types"
import { fetchData } from "@/lib/api/server"

export const getShopCms = () => {
  return fetchData<ProductsApiResponse>("/api/cms/shop")
}

export const getProductDetails = (slug: string) => {
  return fetchData<ProductDetailsApiResponse>(`/api/cms/shop/products/${slug}`)
}
