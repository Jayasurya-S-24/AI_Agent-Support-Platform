import { useState, useEffect } from 'react';
import { analyticsService } from '../../services/analyticsService';

function Analytics() {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const data = await analyticsService.getOverview();
        setOverview(data);
      } catch (err) {
        console.error('Failed to fetch analytics:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOverview();
  }, []);

  if (loading) return <div className="text-center py-12">Loading analytics...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Analytics</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Tickets by Priority</h2>
          <div className="space-y-2">
            {overview?.tickets_by_priority &&
              Object.entries(overview.tickets_by_priority).map(([priority, count]) => (
                <div key={priority} className="flex justify-between">
                  <span className="text-gray-700">{priority}</span>
                  <span className="font-semibold">{count}</span>
                </div>
              ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Tickets by Status</h2>
          <div className="space-y-2">
            {overview?.tickets_by_status &&
              Object.entries(overview.tickets_by_status).map(([status, count]) => (
                <div key={status} className="flex justify-between">
                  <span className="text-gray-700">{status}</span>
                  <span className="font-semibold">{count}</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;