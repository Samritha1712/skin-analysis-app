import React from 'react'
import { Link } from 'react-router-dom'

const NotFoundPage: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-center text-slate-100">
      <h1 className="text-7xl font-bold text-accent-400">404</h1>
      <p className="mt-2 text-sm text-slate-300">The page you are looking for does not exist.</p>
      <Link
        to="/"
        className="mt-4 rounded-full bg-gradient-to-r from-primary-600 to-accent-500 px-5 py-2 text-xs font-semibold"
      >
        Go home
      </Link>
    </div>
  )
}

export default NotFoundPage
