import { Link } from 'react-router-dom';
import StatCard from '../../components/Common/StatCard';

function EmailDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        Email Team Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-5">
        <StatCard
          title="Medium Priority"
          value={22}
          color="yellow"
        />

        <StatCard
          title="Open Tickets"
          value={18}
          color="blue"
        />

        <StatCard
          title="Resolved Today"
          value={14}
          color="green"
        />
      </div>

      <div className="mt-8 bg-white rounded-xl shadow p-6">
        <h2 className="font-semibold mb-4">
          Quick Actions
        </h2>

        <Link
          to="/email-team/medium-priority"
          className="inline-block px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          View Medium Priority Queue
        </Link>
      </div>
    </div>
  );
}

export default EmailDashboard;