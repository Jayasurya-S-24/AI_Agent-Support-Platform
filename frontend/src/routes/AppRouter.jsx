import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from '../pages/auth/LoginPage'
import SignupPage from '../pages/auth/SignupPage'
import AdminDashboard from '../pages/admin/AdminDashboard'
import CallDashboard from '../pages/callTeam/CallDashboard'
import EmailDashboard from '../pages/emailTeam/EmailDashboard'
import CustomerDashboard from '../pages/customer/CustomerDashboard'
import HomePage from '../pages/HomePage'
import Unauthorized from '../pages/Unauthorized'
import NotFound from '../pages/NotFound'
import ProtectedRoute from '../components/Common/ProtectedRoute'
import RoleRedirect from '../components/Common/RoleRedirect'

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/auth/login" element={<LoginPage />} />
      <Route path="/auth/signup" element={<SignupPage />} />

      <Route
        path="/admin/*"
        element={
          <ProtectedRoute requiredRole="ADMIN">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/call-team/*"
        element={
          <ProtectedRoute requiredRole="CALL_TEAM">
            <CallDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/email-team/*"
        element={
          <ProtectedRoute requiredRole="EMAIL_TEAM">
            <EmailDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/customer/*"
        element={
          <ProtectedRoute requiredRole="CUSTOMER">
            <CustomerDashboard />
          </ProtectedRoute>
        }
      />

      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default AppRouter