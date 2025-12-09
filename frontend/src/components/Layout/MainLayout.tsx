import React from 'react'
import Navbar from '../Common/Navbar'

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 py-4 sm:px-8 sm:py-6">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  )
}

export default MainLayout
