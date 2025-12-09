import React from 'react'
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js'
import { Radar } from 'react-chartjs-2'
import type { AnalysisResult } from '../../types/analysis.types'

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

interface Props {
  result: AnalysisResult
}

const SkinMetricsChart: React.FC<Props> = ({ result }) => {
  const data = {
    labels: ['Oily', 'Dry', 'Combination', 'Normal', 'Sensitive'],
    datasets: [
      {
        label: 'Confidence',
        data: [
          result.oily_score,
          result.dry_score,
          result.combination_score,
          result.normal_score,
          result.sensitive_score
        ],
        borderWidth: 2,
        fill: true
      }
    ]
  }

  const options = {
    scales: {
      r: {
        beginAtZero: true,
        max: 1
      }
    },
    plugins: {
      legend: {
        display: false
      }
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <h3 className="mb-3 text-sm font-semibold text-slate-100">Skin Metrics</h3>
      <Radar data={data as any} options={options as any} />
    </div>
  )
}

export default SkinMetricsChart
