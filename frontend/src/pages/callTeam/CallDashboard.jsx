import { Link } from 'react-router-dom';
import StatCard from '../../components/Common/StatCard';

function CallDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Call Centre Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-5">
        <StatCard title="High Priority" value={15} color="red" />
        <StatCard title="Critical Tickets" value={8} color="red" />
        <StatCard title="Escalated Cases" value={5} color="yellow" />
      </div>

      <div className="mt-8 bg-white rounded-xl shadow p-6">
        <h2 className="font-semibold mb-4">Quick Actions</h2>

        <div className="flex gap-4">
          <Link
            to="/call-team/high-priority"
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            High Priority Tickets
          </Link>

          <Link
            to="/call-team/escalated"
            className="px-4 py-2 bg-yellow-500 text-white rounded"
          >
            Escalated Cases
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CallDashboard;