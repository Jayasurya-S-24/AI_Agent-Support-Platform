import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function CustomerLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <h1 className="text-xl font-bold text-gray-800">
                Customer Support
              </h1>
              <div className="flex space-x-4">
                <Link to="/customer" className="text-gray-600 hover:text-blue-600">
                  Dashboard
                </Link>
                <Link
                  to="/customer/raise-complaint"
                  className="text-gray-600 hover:text-blue-600"
                >
                  Raise Complaint
                </Link>
                <Link
                  to="/customer/my-tickets"
                  className="text-gray-600 hover:text-blue-600"
                >
                  My Tickets
                </Link>
                <Link
                  to="/customer/chat"
                  className="text-gray-600 hover:text-blue-600"
                >
                  Support Chat
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{user?.name}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}

export default CustomerLayout;