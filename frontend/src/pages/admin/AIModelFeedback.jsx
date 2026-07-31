import { useState } from 'react';
import { adminService } from '../../services/adminService';

function AIModelFeedback() {
  const [ticketId, setTicketId] = useState('');
  const [isCorrect, setIsCorrect] = useState('yes');
  const [actualCategory, setActualCategory] = useState('');
  const [actualPriority, setActualPriority] = useState('');
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      await adminService.submitAIFeedback(
        parseInt(ticketId, 10),
        isCorrect === 'yes',
        actualCategory,
        actualPriority
      );
      setMessage({ type: 'success', text: 'Feedback submitted successfully!' });
      setTicketId('');
      setActualCategory('');
      setActualPriority('');
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to submit feedback. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">AI Model Feedback</h1>
      <div className="bg-white rounded-lg shadow p-6 max-w-2xl">
        {message && (
          <div
            className={`mb-4 p-4 rounded-md text-sm ${
              message.type === 'success'
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Ticket ID</label>
            <input
              type="number"
              value={ticketId}
              onChange={(e) => setTicketId(e.target.value)}
              required
              placeholder="e.g. 101"
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Was AI prediction correct?</label>
            <select
              value={isCorrect}
              onChange={(e) => setIsCorrect(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            >
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Actual Category</label>
            <input
              type="text"
              value={actualCategory}
              onChange={(e) => setActualCategory(e.target.value)}
              required
              placeholder="e.g. Billing, Technical"
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Actual Priority</label>
            <select
              value={actualPriority}
              onChange={(e) => setActualPriority(e.target.value)}
              required
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            >
              <option value="">Select Priority</option>
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
              <option value="CRITICAL">CRITICAL</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 transition-colors font-medium"
          >
            {loading ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AIModelFeedback;