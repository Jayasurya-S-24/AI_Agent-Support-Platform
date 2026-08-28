import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ticketService } from '../../services/ticketService';
import TicketTracker from '../../components/customer/TicketTracker';
import Loader from '../../components/Common/Loader';

function TicketStatus() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ticketService
      .getTicketById(id)
      .then(setTicket)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (!ticket) return <p>Ticket not found.</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Ticket #{ticket.ticket_id}</h1>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold">{ticket.subject}</h2>
        <p className="mt-3 text-gray-700">{ticket.description}</p>
        <p className="mt-4 text-sm text-gray-500">
          Category: {ticket.category} · Priority: {ticket.priority}
        </p>
      </div>

      <TicketTracker status={ticket.status} />
    </div>
  );
}

export default TicketStatus;