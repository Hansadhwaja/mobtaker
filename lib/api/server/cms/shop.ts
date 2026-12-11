import {
  ProductsApiResponse,
  ProductDetailsApiResponse,
  ShopSearchParams,
} from "@/types"
import { fetchData } from "@/lib/api/server"

export const getShopCms = (params: ShopSearchParams) => {
  const query = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      query.set(key, value)
    }
  })

  return fetchData<ProductsApiResponse>(`/api/cms/shop?${query.toString()}`)
}

export const getProductDetails = (slug: string) => {
  return fetchData<ProductDetailsApiResponse>(`/api/cms/shop/products/${slug}`)
}
