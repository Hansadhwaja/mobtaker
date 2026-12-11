import { ProductsApiResponse, ProductDetailsApiResponse } from "@/types"
import { fetchData } from "@/lib/api/server"

type ShopFiltersParams = {
  search?: string
  category?: string
  productType?: string
  dosageForm?: string
  manufacturer?: string
}

export const getShopCms = (params: ShopFiltersParams) => {
  const query = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      query.set(key, value)
    }
  })

  return fetchData<ProductsApiResponse>(`/api/cms/shop?${query.toString()}`)
}

// export const getShopFilteredProducts = (params: ShopFiltersParams) => {
//   const query = new URLSearchParams()

//   Object.entries(params).forEach(([key, value]) => {
//     if (value) {
//       query.set(key, value)
//     }
//   })

//   return fetchData<ProductsApiResponse>(
//     `/api/cms/shop/filter?${query.toString()}`
//   )
// }

export const getProductDetails = (slug: string) => {
  return fetchData<ProductDetailsApiResponse>(`/api/cms/shop/products/${slug}`)
}
