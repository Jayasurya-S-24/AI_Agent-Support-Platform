import { useState } from 'react';

function CallNotesForm({ ticketId, onSubmit }) {
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!notes.trim()) return;

    setLoading(true);
    try {
      await onSubmit?.({
        ticket_id: ticketId,
        message: notes.trim(),
        sender_role: 'CALL_TEAM',
      });
      setNotes('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6">
      <h3 className="font-semibold text-gray-800 mb-3">Call Notes</h3>

      <textarea
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        rows="5"
        placeholder="Write the call notes..."
        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        type="submit"
        disabled={loading || !notes.trim()}
        className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading ? 'Saving...' : 'Save Notes'}
      </button>
    </form>
  );
}

export default CallNotesForm;