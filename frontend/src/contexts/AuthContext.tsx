import React, { createContext, useContext, useState, useEffect } from 'react'
import { api } from '../services/api'
import { clearToken, setToken, getToken } from '../services/storage'
import type { User } from '../types/user.types'

interface AuthContextValue {
  user: User | null
  loading: boolean
  login: (username: string, password: string) => Promise<void>
  register: (username: string, password: string, email?: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = getToken()
    if (!token) {
      setLoading(false)
      return
    }
    // in a real app we'd fetch /me; here just mark as logged in
    setUser({ id: 1, username: 'testuser', email: 'demo@example.com' })
    setLoading(false)
  }, [])

  const login = async (username: string, password: string) => {
    const res = await api.post('/auth/login', { username, password })
    setToken(res.data.access_token)
    setUser({ id: 1, username, email: '' })
  }

  const register = async (username: string, password: string, email?: string) => {
    await api.post('/auth/register', { username, password, email })
    await login(username, password)
  }

  const logout = () => {
    clearToken()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
