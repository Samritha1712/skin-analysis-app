import React, { useEffect, useState } from 'react'
import MainLayout from '../components/Layout/MainLayout'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import type { Product } from '../types/product.types'
import ProductGrid from '../components/Products/ProductGrid'
import LoadingSpinner from '../components/Common/LoadingSpinner'

const ProductsPage: React.FC = () => {
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const [products, setProducts] = useState<Product[]>([])
  const [loadingData, setLoadingData] = useState(true)

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login')
    }
  }, [loading, user, navigate])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get<Product[]>('/products/')
        setProducts(res.data)
      } finally {
        setLoadingData(false)
      }
    }
    fetchProducts()
  }, [])

  if (loading || loadingData) return <LoadingSpinner />
  if (!user) return null

  return (
    <MainLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-white">Product library</h2>
            <p className="text-xs text-slate-300">
              Explore curated cleansers, moisturizers and sunscreens mapped to different skin types.
            </p>
          </div>
        </div>
        <ProductGrid products={products} />
      </div>
    </MainLayout>
  )
}

export default ProductsPage
