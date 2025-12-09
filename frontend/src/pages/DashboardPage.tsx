import React, { useEffect, useState } from 'react'
import MainLayout from '../components/Layout/MainLayout'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import ImageUploader from '../components/Dashboard/ImageUploader'
import CameraCapture from '../components/Dashboard/CameraCapture'
import SkinMetricsChart from '../components/Dashboard/SkinMetricsChart'
import type { AnalysisResult } from '../types/analysis.types'
import ProductGrid from '../components/Products/ProductGrid'
import LoadingSpinner from '../components/Common/LoadingSpinner'

const DashboardPage: React.FC = () => {
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const [result, setResult] = useState<AnalysisResult | null>(null)

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login')
    }
  }, [loading, user, navigate])

  if (loading) return <LoadingSpinner />
  if (!user) return null

  return (
    <MainLayout>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr),minmax(0,1.1fr)]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h2 className="text-lg font-semibold text-white">Start your analysis</h2>
            <p className="mt-1 text-xs text-slate-300">
              Upload a clear selfie or capture one using your camera. We&apos;ll analyze your skin and suggest a routine.
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <ImageUploader onResult={setResult} />
              <CameraCapture onResult={setResult} />
            </div>
          </div>
        </div>
        <div className="space-y-4">
          {result ? (
            <>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-accent-300">Your skin type</p>
                <p className="mt-1 text-2xl font-bold capitalize text-white">{result.skin_type} skin</p>
                <p className="mt-2 text-xs text-slate-300">
                  These products are selected based on the confidence scores from our AI model.
                </p>
              </div>
              <SkinMetricsChart result={result} />
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <h3 className="mb-3 text-sm font-semibold text-slate-100">Recommended products</h3>
                <ProductGrid products={result.recommended_products} />
              </div>
            </>
          ) : (
            <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/5 p-6 text-sm text-slate-300">
              Your analysis results will appear here.
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  )
}

export default DashboardPage
