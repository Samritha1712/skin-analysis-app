import React, { useRef, useState } from 'react'
import Webcam from 'react-webcam'
import { api } from '../../services/api'
import type { AnalysisResult } from '../../types/analysis.types'
import ErrorAlert from '../Common/ErrorAlert'

interface Props {
  onResult: (result: AnalysisResult) => void
}

const videoConstraints = {
  width: 320,
  height: 240,
  facingMode: 'user'
}

const CameraCapture: React.FC<Props> = ({ onResult }) => {
  const webcamRef = useRef<Webcam | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const capture = async () => {
    if (!webcamRef.current) return
    const screenshot = webcamRef.current.getScreenshot()
    if (!screenshot) return

    const res = await fetch(screenshot)
    const blob = await res.blob()
    const file = new File([blob], 'capture.jpg', { type: 'image/jpeg' })

    const formData = new FormData()
    formData.append('file', file)
    setError(null)
    setLoading(true)
    try {
      const response = await api.post<AnalysisResult>('/analysis/upload-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      onResult(response.data)
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Capture failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-3">
      <ErrorAlert message={error} />
      <div className="overflow-hidden rounded-2xl border border-white/10">
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          videoConstraints={videoConstraints}
          className="h-48 w-full object-cover"
        />
      </div>
      <button
        type="button"
        onClick={capture}
        disabled={loading}
        className="w-full rounded-xl bg-gradient-to-r from-primary-600 to-accent-500 py-2 text-sm font-semibold disabled:opacity-60"
      >
        {loading ? 'Analyzing...' : 'Capture & Analyze'}
      </button>
    </div>
  )
}

export default CameraCapture
