import { Product } from "@/types/Product"
import ProductCard from "./ProductCard"
import { Company } from "@/types/Company"

interface ProductListProps {
  products: Product[]
  baseColor?: Company["baseColor"]
}

const ProductList = ({ products, baseColor }: ProductListProps) => {
  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            baseColor={baseColor}
          />
        ))}
      </div>
    </section>
  )
}

export default ProductList
