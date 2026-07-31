import { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import StatCard from '../../components/Common/StatCard';

function AdminDashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const data = await adminService.getDashboardSummary();
        setSummary(data);
      } catch (err) {
        console.error('Failed to fetch dashboard summary:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  if (loading) return <div className="text-center py-12">Loading dashboard...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Tickets" value={summary?.total_tickets || 0} color="blue" />
        <StatCard title="Open Tickets" value={summary?.open_tickets || 0} color="yellow" />
        <StatCard title="Resolved Tickets" value={summary?.resolved_tickets || 0} color="green" />
        <StatCard title="Critical Priority" value={summary?.critical_priority || 0} color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <a href="/admin/tickets" className="block px-4 py-3 bg-blue-50 text-blue-700 rounded hover:bg-blue-100">
              View All Tickets
            </a>
            <a href="/admin/users" className="block px-4 py-3 bg-green-50 text-green-700 rounded hover:bg-green-100">
              Manage Users
            </a>
            <a href="/admin/analytics" className="block px-4 py-3 bg-purple-50 text-purple-700 rounded hover:bg-purple-100">
              View Analytics
            </a>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <p className="text-gray-600">No recent activity to display.</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;