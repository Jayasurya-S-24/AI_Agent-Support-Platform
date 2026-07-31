import { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';

function JiraLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const data = await adminService.getJiraLogs();
        setLogs(data);
      } catch (err) {
        console.error('Failed to fetch Jira logs:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  if (loading) return <div className="text-center py-12">Loading Jira logs...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Jira Logs</h1>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ticket ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Jira Key</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {logs.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-6 py-8 text-center text-gray-500">No Jira logs available</td>
              </tr>
            ) : (
              logs.map((log, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 text-sm text-gray-900">#{log.ticket_id}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{log.jira_key}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{log.action}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className="px-2 py-1 rounded bg-green-100 text-green-700 text-xs">{log.status}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default JiraLogs;