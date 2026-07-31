import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white">
        <div className="p-4">
          <h1 className="text-xl font-bold">Admin Panel</h1>
          <p className="text-sm text-gray-400 mt-1">{user?.name}</p>
        </div>
        <nav className="mt-4">
          <Link to="/admin" className="block px-4 py-2 hover:bg-gray-800">
            Dashboard
          </Link>
          <Link to="/admin/tickets" className="block px-4 py-2 hover:bg-gray-800">
            All Tickets
          </Link>
          <Link to="/admin/users" className="block px-4 py-2 hover:bg-gray-800">
            Manage Users
          </Link>
          <Link to="/admin/analytics" className="block px-4 py-2 hover:bg-gray-800">
            Analytics
          </Link>
          <Link to="/admin/jira-logs" className="block px-4 py-2 hover:bg-gray-800">
            Jira Logs
          </Link>
          <Link to="/admin/ai-feedback" className="block px-4 py-2 hover:bg-gray-800">
            AI Feedback
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="bg-white shadow">
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Admin Dashboard
            </h2>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{user?.email}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;