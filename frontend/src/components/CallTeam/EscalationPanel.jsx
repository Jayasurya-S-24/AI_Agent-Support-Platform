function EscalationPanel({ ticket, onEscalate, loading = false }) {
  if (!ticket) {
    return (
      <div className="bg-white rounded-xl shadow p-6 text-gray-500">
        Select a ticket to view escalation options.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h3 className="font-semibold text-gray-800 mb-3">Escalation Panel</h3>

      <p className="text-sm text-gray-600 mb-4">
        Escalate ticket #{ticket.ticket_id} if it requires admin or specialist
        attention.
      </p>

      <button
        type="button"
        onClick={() => onEscalate?.(ticket)}
        disabled={loading}
        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:bg-gray-400"
      >
        {loading ? 'Escalating...' : 'Escalate Ticket'}
      </button>
    </div>
  );
}

export default EscalationPanel;