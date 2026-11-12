import ProductList from "./Product/ProductList"
import { Product } from "@/types"

interface Props {
  products: Product[]
}

const ShopSection = ({ products }: Props) => {
  return (
    <section className="space-y-6">
      <ProductList products={products} />
    </section>
  )
}

export default ShopSection
