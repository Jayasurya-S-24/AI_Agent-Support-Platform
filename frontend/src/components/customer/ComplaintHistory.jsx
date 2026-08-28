import { Link } from 'react-router-dom';
import { formatDateTime } from '../../utils/formatters';

function ComplaintHistory({ tickets = [] }) {
  return (
    <div className="bg-white rounded-xl shadow">
      <div className="p-5 border-b">
        <h2 className="font-semibold">Complaint History</h2>
      </div>

      <div className="divide-y">
        {tickets.length === 0 ? (
          <p className="p-6 text-gray-500">No complaints found.</p>
        ) : (
          tickets.map((ticket) => (
            <div key={ticket.ticket_id} className="p-5">
              <div className="flex justify-between gap-4">
                <div>
                  <h3 className="font-semibold">{ticket.subject}</h3>
                  <p className="text-sm text-gray-500">
                    #{ticket.ticket_id} · {formatDateTime(ticket.created_at)}
                  </p>
                </div>

                <span className="text-sm font-medium">{ticket.status}</span>
              </div>

              <Link
                to={`/customer/ticket/${ticket.ticket_id}`}
                className="inline-block mt-3 text-blue-600 text-sm hover:underline"
              >
                View details
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ComplaintHistory;