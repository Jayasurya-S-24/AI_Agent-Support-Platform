import { useEffect, useState } from 'react';
import { ticketService } from '../../services/ticketService';
import Table from '../../components/Common/Table';

function MyTickets() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    ticketService.getMyTickets().then(setTickets).catch(console.error);
  }, []);

  const columns = [
    { key: 'ticket_id', label: 'Ticket ID', render: (row) => `#${row.ticket_id}` },
    { key: 'subject', label: 'Subject' },
    { key: 'category', label: 'Category' },
    { key: 'priority', label: 'Priority' },
    { key: 'status', label: 'Status' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Tickets</h1>
      <Table columns={columns} rows={tickets} />
    </div>
  );
}

export default MyTickets;