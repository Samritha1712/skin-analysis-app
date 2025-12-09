import React from 'react'

interface Props {
  message: string | null
}

const ErrorAlert: React.FC<Props> = ({ message }) => {
  if (!message) return null
  return (
    <div className="mb-4 rounded-lg border border-red-500/40 bg-red-950/40 px-4 py-2 text-sm text-red-100">
      {message}
    </div>
  )
}

export default ErrorAlert
