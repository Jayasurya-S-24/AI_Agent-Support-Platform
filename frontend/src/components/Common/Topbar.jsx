import { useAuth } from '../../hooks/useAuth';

function Topbar({ title = 'Dashboard' }) {
  const { user } = useAuth();

  return (
    <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
      <span className="text-sm text-gray-600">
        {user?.name || user?.email || 'Guest'}
      </span>
    </header>
  );
}

export default Topbar;