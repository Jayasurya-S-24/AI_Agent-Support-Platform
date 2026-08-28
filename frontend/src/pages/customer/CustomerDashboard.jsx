import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import ChatbotWidget from '../../components/customer/ChatbotWidget';

function CustomerDashboard() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        Welcome, {user?.name || 'Customer'}
      </h1>

      <div className="grid md:grid-cols-3 gap-5">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="font-semibold">My Tickets</h2>
          <p className="text-3xl font-bold text-blue-600 mt-3">3</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="font-semibold">Open Tickets</h2>
          <p className="text-3xl font-bold text-yellow-600 mt-3">2</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="font-semibold">Resolved Tickets</h2>
          <p className="text-3xl font-bold text-green-600 mt-3">1</p>
        </div>
      </div>

      <div className="mt-8 flex gap-4">
        <Link
          to="/customer/raise-complaint"
          className="px-5 py-2 bg-blue-600 text-white rounded"
        >
          Raise Complaint
        </Link>

        <Link
          to="/customer/my-tickets"
          className="px-5 py-2 border border-blue-600 text-blue-600 rounded"
        >
          View Tickets
        </Link>
      </div>

      <ChatbotWidget />
    </div>
  );
}

export default CustomerDashboard;