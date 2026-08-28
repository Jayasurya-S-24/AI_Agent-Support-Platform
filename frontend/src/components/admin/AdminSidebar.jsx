import { NavLink } from 'react-router-dom';

const links = [
  { label: 'Dashboard', to: '/admin' },
  { label: 'All Tickets', to: '/admin/tickets' },
  { label: 'Manage Users', to: '/admin/users' },
  { label: 'Analytics', to: '/admin/analytics' },
  { label: 'Jira Logs', to: '/admin/jira-logs' },
  { label: 'AI Feedback', to: '/admin/ai-feedback' },
];

function AdminSidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-4">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

      <nav className="space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `block px-4 py-3 rounded ${
                isActive ? 'bg-blue-600' : 'hover:bg-slate-800'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default AdminSidebar;