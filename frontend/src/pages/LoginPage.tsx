import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import LoginForm from '../components/Auth/LoginForm'
import AuthLayout from '../components/Layout/AuthLayout'

const LoginPage: React.FC = () => {
  const navigate = useNavigate()
  const [mode] = useState<'login' | 'register'>('login')

  return (
    <AuthLayout>
      <div>
        <h2 className="text-xl font-semibold text-white">Welcome back</h2>
        <p className="mt-1 text-xs text-slate-300">
          Sign in with your account. Or{' '}
          <Link to="/register" className="font-semibold text-accent-400 hover:text-accent-300">
            create a new one
          </Link>
          .
        </p>
        <div className="mt-6">
          {mode === 'login' && <LoginForm onSuccess={() => navigate('/dashboard')} />}
        </div>
      </div>
    </AuthLayout>
  )
}

export default LoginPage
