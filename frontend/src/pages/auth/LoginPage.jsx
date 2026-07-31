import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import LoginForm from '../../components/auth/LoginForm'

function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const handleSubmit = async (email, password) => {
    try {
      await login(email, password)
      const role = localStorage.getItem('role')
      if (role === 'ADMIN') navigate('/admin')
      else if (role === 'CALL_TEAM') navigate('/call-team')
      else if (role === 'EMAIL_TEAM') navigate('/email-team')
      else if (role === 'CUSTOMER') navigate('/customer')
      else navigate('/')
    } catch (err) {
      setError('Invalid email or password')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>
        {error && <div className="text-red-500 text-sm mb-4">{error}</div>}
        <LoginForm onSubmit={handleSubmit} />
      </div>
    </div>
  )
}

export default LoginPage