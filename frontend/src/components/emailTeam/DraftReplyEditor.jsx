import { useState } from 'react';

function DraftReplyEditor({ initialReply = '', onSend }) {
  const [reply, setReply] = useState(initialReply);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!reply.trim()) return;

    setLoading(true);
    try {
      await onSend?.(reply.trim());
      setReply('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6">
      <h3 className="font-semibold mb-3">Reply to Customer</h3>

      <textarea
        value={reply}
        onChange={(event) => setReply(event.target.value)}
        rows="8"
        placeholder="Write your reply..."
        className="w-full border rounded-lg px-3 py-2"
      />

      <button
        disabled={loading || !reply.trim()}
        className="mt-3 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:bg-gray-400"
      >
        {loading ? 'Sending...' : 'Send Reply'}
      </button>
    </form>
  );
}

export default DraftReplyEditor;