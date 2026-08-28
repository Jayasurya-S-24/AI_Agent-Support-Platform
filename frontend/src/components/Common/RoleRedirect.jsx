import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

function RoleRedirect() {
  const { role, token } = useAuth();

  if (!token) return <Navigate to="/auth/login" replace />;

  const routes = {
    ADMIN: '/admin',
    CALL_TEAM: '/call-team',
    EMAIL_TEAM: '/email-team',
    CUSTOMER: '/customer',
  };

  return <Navigate to={routes[role] || '/'} replace />;
}

export default RoleRedirect;