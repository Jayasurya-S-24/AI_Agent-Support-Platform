import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService } from '../../services/authService'
import SignupForm from '../../components/auth/SignupForm'

function SignupPage() {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const handleSubmit = async (data) => {
    try {
      await authService.signup(data.name, data.email, data.password, data.role)
      navigate('/auth/login')
    } catch (err) {
      setError('Signup failed. Please try again.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Sign Up</h1>
        {error && <div className="text-red-500 text-sm mb-4">{error}</div>}
        <SignupForm onSubmit={handleSubmit} />
      </div>
    </div>
  )
}

export default SignupPage