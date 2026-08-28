import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { ticketService } from '../../services/ticketService';
import ComplaintForm from '../../components/customer/ComplaintForm';

function RaiseComplaint() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const submitComplaint = async (form) => {
    setLoading(true);
    setMessage('');

    try {
      await ticketService.createTicket({
        ...form,
        customer_id: user?.id,
        customer_email: user?.email,
        source_channel: 'portal',
      });

      setMessage('Complaint submitted successfully.');
      setTimeout(() => navigate('/customer/my-tickets'), 1200);
    } catch {
      setMessage('Unable to submit complaint.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <ComplaintForm onSubmit={submitComplaint} loading={loading} />
      {message && <p className="mt-4 text-sm text-blue-600">{message}</p>}
    </div>
  );
}

export default RaiseComplaint;