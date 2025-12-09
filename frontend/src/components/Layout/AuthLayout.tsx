import React from 'react'

const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950">
      <div className="mx-4 grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-2xl shadow-purple-900/40 md:grid-cols-[1.1fr,1.2fr]">
        <div className="gradient-bg flex flex-col justify-between p-8 text-sm text-slate-50">
          <div>
            <h1 className="text-3xl font-bold leading-tight">AI Skin Analysis</h1>
            <p className="mt-3 max-w-xs text-slate-100">
              Upload or capture your selfie and get instant skin insights with product recommendations tailored for you.
            </p>
          </div>
          <ul className="mt-6 space-y-2 text-xs text-slate-100/90">
            <li>• AI-powered skin type detection</li>
            <li>• Dermatologist-inspired routines</li>
            <li>• Track your progress over time</li>
          </ul>
        </div>
        <div className="bg-slate-950/70 p-6 sm:p-8">{children}</div>
      </div>
    </div>
  )
}

export default AuthLayout
