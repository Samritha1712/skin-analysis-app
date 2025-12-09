import type { Product } from './product.types'

export interface AnalysisBase {
  skin_type: string
  oily_score: number
  dry_score: number
  combination_score: number
  normal_score: number
  sensitive_score: number
}

export interface AnalysisResult extends AnalysisBase {
  id: number
  created_at: string
  recommended_products: Product[]
}

export interface AnalysisHistoryItem extends AnalysisBase {
  id: number
  created_at: string
}
