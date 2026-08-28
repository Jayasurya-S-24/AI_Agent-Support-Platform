import { formatDateTime } from '../../utils/formatters';

function ThreadViewer({ messages = [] }) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h3 className="font-semibold mb-4">Conversation Thread</h3>

      <div className="space-y-4">
        {messages.length === 0 ? (
          <p className="text-gray-500">No messages available.</p>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`p-4 rounded-lg ${
                message.sender_role === 'CUSTOMER'
                  ? 'bg-gray-100'
                  : 'bg-blue-50'
              }`}
            >
              <div className="flex justify-between mb-2">
                <span className="font-medium">
                  {message.sender_name || message.sender_role}
                </span>
                <span className="text-xs text-gray-500">
                  {formatDateTime(message.created_at)}
                </span>
              </div>
              <p className="text-sm text-gray-700">{message.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ThreadViewer;