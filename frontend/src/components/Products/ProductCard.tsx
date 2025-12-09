import React from 'react'
import type { Product } from '../../types/product.types'

interface Props {
  product: Product
}

const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-4 text-sm shadow-lg shadow-primary-900/30">
      <div>
        <h3 className="text-base font-semibold text-white">{product.name}</h3>
        <p className="text-xs text-slate-300">{product.brand}</p>
        <p className="mt-2 text-xs text-slate-300">{product.description}</p>
        <p className="mt-2 text-xs text-slate-400 capitalize">For: {product.skin_type} skin</p>
        {product.price && <p className="mt-1 text-xs text-accent-300">Approx. ₹{product.price}</p>}
      </div>
      <div className="mt-3 flex gap-2">
        {product.amazon_url && (
          <a
            href={product.amazon_url}
            target="_blank"
            rel="noreferrer"
            className="flex-1 rounded-xl bg-slate-900/80 px-3 py-1 text-center text-xs font-semibold hover:bg-slate-900"
          >
            Amazon
          </a>
        )}
        {product.nykaa_url && (
          <a
            href={product.nykaa_url}
            target="_blank"
            rel="noreferrer"
            className="flex-1 rounded-xl bg-accent-500/90 px-3 py-1 text-center text-xs font-semibold hover:bg-accent-500"
          >
            Nykaa
          </a>
        )}
      </div>
    </div>
  )
}

export default ProductCard
