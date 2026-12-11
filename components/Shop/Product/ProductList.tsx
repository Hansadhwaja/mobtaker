import { BaseColor, Product } from "@/types"
import ProductCard from "./ProductCard"
import EmptyProducts from "./EmptyProducts"

interface ProductListProps {
  products: Product[]
  baseColor?: BaseColor
}

const ProductList = ({ products, baseColor }: ProductListProps) => {
  if (!products.length) {
    return <EmptyProducts />
  }
  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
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
