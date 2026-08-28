import { Link } from 'react-router-dom';
import { formatDateTime } from '../../utils/formatters';
import {
  getPriorityColor,
  getPriorityLabel,
  sortTicketsByPriority,
} from '../../utils/priorityUtils';

function PriorityQueue({ tickets = [] }) {
  const sortedTickets = sortTicketsByPriority(tickets);

  return (
    <div className="bg-white rounded-xl shadow">
      <div className="p-5 border-b">
        <h3 className="font-semibold text-gray-800">Priority Queue</h3>
      </div>

      <div className="divide-y">
        {sortedTickets.length === 0 ? (
          <p className="p-6 text-gray-500">No priority tickets available.</p>
        ) : (
          sortedTickets.map((ticket) => (
            <div
              key={ticket.ticket_id}
              className="p-5 flex justify-between items-center"
            >
              <div>
                <p className="font-semibold text-gray-800">
                  {ticket.subject}
                </p>
                <p className="text-sm text-gray-500">
                  #{ticket.ticket_id} · {formatDateTime(ticket.created_at)}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span
                  className={`px-2 py-1 text-xs text-white rounded ${getPriorityColor(
                    ticket.priority
                  )}`}
                >
                  {getPriorityLabel(ticket.priority)}
                </span>

                <Link
                  to={`/call-team/ticket/${ticket.ticket_id}`}
                  className="text-blue-600 text-sm hover:underline"
                >
                  Open
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default PriorityQueue;