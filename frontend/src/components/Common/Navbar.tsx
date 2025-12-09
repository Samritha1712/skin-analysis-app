import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

const Navbar: React.FC = () => {
  const { user, logout } = useAuth()
  return (
    <header className="flex items-center justify-between border-b border-white/10 bg-slate-950/60 px-4 py-3 backdrop-blur">
      <Link to="/dashboard" className="text-lg font-semibold">
        <span className="bg-gradient-to-r from-primary-400 to-accent-300 bg-clip-text text-transparent">
          SkinVision
        </span>
      </Link>
      <nav className="flex items-center gap-4 text-sm">
        <Link to="/dashboard" className="text-slate-200 hover:text-white">
          Dashboard
        </Link>
        <Link to="/products" className="text-slate-200 hover:text-white">
          Products
        </Link>
        <Link to="/history" className="text-slate-200 hover:text-white">
          History
        </Link>
        {user && (
          <>
            <span className="hidden text-xs text-slate-300 sm:inline">Hi, {user.username}</span>
            <button
              onClick={logout}
              className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-100 hover:bg-slate-700"
            >
              Logout
            </button>
          </>
        )}
      </nav>
    </header>
  )
}

export default Navbar
