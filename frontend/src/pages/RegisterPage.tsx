import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import RegisterForm from '../components/Auth/RegisterForm'
import AuthLayout from '../components/Layout/AuthLayout'

const RegisterPage: React.FC = () => {
  const navigate = useNavigate()

  return (
    <AuthLayout>
      <div>
        <h2 className="text-xl font-semibold text-white">Create your account</h2>
        <p className="mt-1 text-xs text-slate-300">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-accent-400 hover:text-accent-300">
            Log in
          </Link>
          .
        </p>
        <div className="mt-6">
          <RegisterForm onSuccess={() => navigate('/dashboard')} />
        </div>
      </div>
    </AuthLayout>
  )
}

export default RegisterPage
