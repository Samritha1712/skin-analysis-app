import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import ErrorAlert from '../Common/ErrorAlert'

interface Props {
  onSuccess: () => void
}

const LoginForm: React.FC<Props> = ({ onSuccess }) => {
  const { login } = useAuth()
  const [username, setUsername] = useState('testuser')
  const [password, setPassword] = useState('password123')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login(username, password)
      onSuccess()
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <ErrorAlert message={error} />
      <div>
        <label className="mb-1 block text-sm font-medium">Username</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent-500"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent-500"
        />
        <p className="mt-1 text-xs text-slate-300">Demo credentials: testuser / password123</p>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="mt-2 w-full rounded-xl bg-gradient-to-r from-primary-600 to-accent-500 py-2 text-sm font-semibold shadow-lg shadow-primary-900/50 disabled:opacity-60"
      >
        {loading ? 'Logging in...' : 'Log in'}
      </button>
    </form>
  )
}

export default LoginForm
