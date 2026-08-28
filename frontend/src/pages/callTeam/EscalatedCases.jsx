import { useEffect, useState } from 'react';
import { ticketService } from '../../services/ticketService';
import Table from '../../components/Common/Table';

function EscalatedCases() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    ticketService
      .getAllTickets()
      .then((data) =>
        setTickets(
          data.filter(
            (ticket) =>
              ticket.status === 'ESCALATED' || ticket.priority === 'CRITICAL'
          )
        )
      )
      .catch(console.error);
  }, []);

  const columns = [
    { key: 'ticket_id', label: 'Ticket ID', render: (row) => `#${row.ticket_id}` },
    { key: 'subject', label: 'Subject' },
    { key: 'priority', label: 'Priority' },
    { key: 'status', label: 'Status' },
    { key: 'customer_email', label: 'Customer' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Escalated Cases</h1>
      <Table columns={columns} rows={tickets} />
    </div>
  );
}

export default EscalatedCases;