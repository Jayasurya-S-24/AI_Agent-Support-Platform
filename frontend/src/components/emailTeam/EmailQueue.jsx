import { Link } from 'react-router-dom';
import { formatDateTime } from '../../utils/formatters';

function EmailQueue({ tickets = [] }) {
  return (
    <div className="bg-white rounded-xl shadow">
      <div className="p-5 border-b">
        <h2 className="font-semibold">Email Queue</h2>
      </div>

      <div className="divide-y">
        {tickets.length === 0 ? (
          <p className="p-6 text-gray-500">No email tickets found.</p>
        ) : (
          tickets.map((ticket) => (
            <div key={ticket.ticket_id} className="p-5 flex justify-between">
              <div>
                <h3 className="font-semibold">{ticket.subject}</h3>
                <p className="text-sm text-gray-500">
                  {ticket.customer_email} · {formatDateTime(ticket.created_at)}
                </p>
              </div>

              <Link
                to={`/email-team/ticket/${ticket.ticket_id}`}
                className="text-blue-600 text-sm hover:underline"
              >
                Open
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default EmailQueue;