import React, { useRef, useState } from 'react'
import { api } from '../../services/api'
import type { AnalysisResult } from '../../types/analysis.types'
import ErrorAlert from '../Common/ErrorAlert'

interface Props {
  onResult: (result: AnalysisResult) => void
}

const ImageUploader: React.FC<Props> = ({ onResult }) => {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    const file = files[0]
    const formData = new FormData()
    formData.append('file', file)
    setError(null)
    setLoading(true)
    try {
      const res = await api.post<AnalysisResult>('/analysis/upload-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      onResult(res.data)
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Upload failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <ErrorAlert message={error} />
      <div
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
          dragOver ? 'border-accent-500 bg-accent-500/10' : 'border-white/20 bg-white/5'
        }`}
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={(e) => {
          e.preventDefault()
          setDragOver(false)
        }}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          handleFiles(e.dataTransfer.files)
        }}
        onClick={() => inputRef.current?.click()}
      >
        <p className="text-sm text-slate-200">
          Drag & drop a face image here, or <span className="font-semibold text-accent-400">browse</span>
        </p>
        <p className="mt-1 text-xs text-slate-400">Supported formats: JPG, PNG</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      {loading && <p className="mt-2 text-xs text-slate-300">Analyzing...</p>}
    </div>
  )
}

export default ImageUploader
