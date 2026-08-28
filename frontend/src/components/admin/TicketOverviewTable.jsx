import { Link } from 'react-router-dom';
import { formatDateTime, getStatusColor } from '../../utils/formatters';
import {
  getPriorityColor,
  getPriorityLabel,
} from '../../utils/priorityUtils';

function TicketOverviewTable({ tickets = [] }) {
  return (
    <div className="bg-white rounded-xl shadow overflow-x-auto">
      <table className="min-w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="table-heading">Ticket</th>
            <th className="table-heading">Subject</th>
            <th className="table-heading">Priority</th>
            <th className="table-heading">Status</th>
            <th className="table-heading">Team</th>
            <th className="table-heading">Created</th>
            <th className="table-heading">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {tickets.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center py-8 text-gray-500">
                No tickets found
              </td>
            </tr>
          ) : (
            tickets.map((ticket) => (
              <tr key={ticket.ticket_id} className="hover:bg-gray-50">
                <td className="table-cell">#{ticket.ticket_id}</td>
                <td className="table-cell">{ticket.subject}</td>
                <td className="table-cell">
                  <span
                    className={`px-2 py-1 text-xs text-white rounded ${getPriorityColor(
                      ticket.priority
                    )}`}
                  >
                    {getPriorityLabel(ticket.priority)}
                  </span>
                </td>
                <td className="table-cell">
                  <span
                    className={`px-2 py-1 text-xs text-white rounded ${getStatusColor(
                      ticket.status
                    )}`}
                  >
                    {ticket.status}
                  </span>
                </td>
                <td className="table-cell">{ticket.assigned_team || '-'}</td>
                <td className="table-cell">
                  {formatDateTime(ticket.created_at)}
                </td>
                <td className="table-cell">
                  <Link
                    to={`/admin/tickets/${ticket.ticket_id}`}
                    className="text-blue-600 hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TicketOverviewTable;