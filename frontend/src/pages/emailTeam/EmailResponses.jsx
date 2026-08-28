import { useEffect, useState } from 'react';
import { ticketService } from '../../services/ticketService';
import EmailQueue from '../../components/emailTeam/EmailQueue';
import DraftReplyEditor from '../../components/emailTeam/DraftReplyEditor';

function EmailResponses() {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);

  useEffect(() => {
    ticketService
      .getMediumPriorityTickets()
      .then((data) => {
        setTickets(data);
        setSelectedTicket(data[0] || null);
      })
      .catch(console.error);
  }, []);

  const sendReply = async (reply) => {
    console.log('Send reply for ticket:', selectedTicket?.ticket_id, reply);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Email Responses</h1>

      <div className="grid lg:grid-cols-2 gap-6">
        <EmailQueue
          tickets={tickets}
          onSelect={setSelectedTicket}
        />

        <DraftReplyEditor
          initialReply={selectedTicket?.suggested_reply || ''}
          onSend={sendReply}
        />
      </div>
    </div>
  );
}

export default EmailResponses;