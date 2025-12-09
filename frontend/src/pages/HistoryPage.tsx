import React, { useEffect, useState } from 'react'
import MainLayout from '../components/Layout/MainLayout'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import type { AnalysisHistoryItem } from '../types/analysis.types'
import LoadingSpinner from '../components/Common/LoadingSpinner'

const HistoryPage: React.FC = () => {
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const [items, setItems] = useState<AnalysisHistoryItem[]>([])
  const [loadingData, setLoadingData] = useState(true)

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login')
    }
  }, [loading, user, navigate])

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await api.get<AnalysisHistoryItem[]>('/analysis/history')
        setItems(res.data)
      } finally {
        setLoadingData(false)
      }
    }
    if (user) fetchHistory()
  }, [user])

  if (loading || loadingData) return <LoadingSpinner />
  if (!user) return null

  return (
    <MainLayout>
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-white">Analysis history</h2>
        <p className="text-xs text-slate-300">
          See how your skin type predictions have changed over time.
        </p>
        <div className="mt-3 space-y-2 rounded-2xl border border-white/10 bg-white/5 p-3 text-xs">
          {items.length === 0 && <p className="text-slate-300">No past analyses yet.</p>}
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-900/60 px-3 py-2"
            >
              <div>
                <p className="font-semibold capitalize text-white">{item.skin_type} skin</p>
                <p className="text-[11px] text-slate-300">
                  Oily {(item.oily_score * 100).toFixed(0)}% · Dry {(item.dry_score * 100).toFixed(0)}% · Comb{' '}
                  {(item.combination_score * 100).toFixed(0)}% · Normal {(item.normal_score * 100).toFixed(0)}% ·
                  Sensitive {(item.sensitive_score * 100).toFixed(0)}%
                </p>
              </div>
              <p className="text-[11px] text-slate-400">
                {new Date(item.created_at).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  )
}

export default HistoryPage
