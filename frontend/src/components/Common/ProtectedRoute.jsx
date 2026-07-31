import { Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

function ProtectedRoute({ requiredRole, children }) {
  const { token, role } = useAuth()

  if (!token) {
    return <Navigate to="/auth/login" replace />
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}

export default ProtectedRoute