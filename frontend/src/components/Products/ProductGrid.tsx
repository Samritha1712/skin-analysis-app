import React from 'react'
import type { Product } from '../../types/product.types'
import ProductCard from './ProductCard'

interface Props {
  products: Product[]
}

const ProductGrid: React.FC<Props> = ({ products }) => {
  if (!products.length) {
    return <p className="text-sm text-slate-300">No products found.</p>
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}

export default ProductGrid
