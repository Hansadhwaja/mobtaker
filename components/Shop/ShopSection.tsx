import { products } from "@/constants/Products"
import ProductList from "./Product/ProductList"

const ShopSection = () => {
  return (
    <section className="space-y-6">
      <ProductList products={products} />
    </section>
  )
}

export default ShopSection
