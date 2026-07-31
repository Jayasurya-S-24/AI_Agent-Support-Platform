import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ROLES, getRoleDisplayName } from '../utils/roleUtils';

function TeamLayout() {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isCallTeam = role === ROLES.CALL_TEAM;
  const isEmailTeam = role === ROLES.EMAIL_TEAM;

  const handleLogout = () => {
    logout();
    navigate('/auth/login');
  };

  const teamName = getRoleDisplayName(role);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-900 text-white">
        <div className="p-4">
          <h1 className="text-xl font-bold">{teamName}</h1>
          <p className="text-sm text-blue-200 mt-1">{user?.name}</p>
        </div>
        <nav className="mt-4">
          {isCallTeam && (
            <>
              <Link to="/call-team" className="block px-4 py-2 hover:bg-blue-800">
                Dashboard
              </Link>
              <Link
                to="/call-team/high-priority"
                className="block px-4 py-2 hover:bg-blue-800"
              >
                High Priority
              </Link>
              <Link
                to="/call-team/escalated"
                className="block px-4 py-2 hover:bg-blue-800"
              >
                Escalated Cases
              </Link>
            </>
          )}
          {isEmailTeam && (
            <>
              <Link to="/email-team" className="block px-4 py-2 hover:bg-blue-800">
                Dashboard
              </Link>
              <Link
                to="/email-team/medium-priority"
                className="block px-4 py-2 hover:bg-blue-800"
              >
                Medium Priority
              </Link>
              <Link
                to="/email-team/responses"
                className="block px-4 py-2 hover:bg-blue-800"
              >
                Email Responses
              </Link>
            </>
          )}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="bg-white shadow">
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-lg font-semibold text-gray-800">
              {teamName} Dashboard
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

export default TeamLayout;