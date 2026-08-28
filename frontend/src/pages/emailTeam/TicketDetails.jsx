import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ticketService } from '../../services/ticketService';
import Loader from '../../components/Common/Loader';
import DraftReplyEditor from '../../components/emailTeam/DraftReplyEditor';
import ThreadViewer from '../../components/emailTeam/ThreadViewer';

function TicketDetails() {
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
      <div className="bg-white rounded-xl shadow p-6">
        <h1 className="text-2xl font-bold">{ticket.subject}</h1>
        <p className="mt-3 text-gray-700">{ticket.description}</p>
      </div>

      <ThreadViewer messages={ticket.messages || []} />

      <DraftReplyEditor
        initialReply={ticket.suggested_reply || ''}
        onSend={(reply) => console.log('Reply:', reply)}
      />
    </div>
  );
}

export default TicketDetails;