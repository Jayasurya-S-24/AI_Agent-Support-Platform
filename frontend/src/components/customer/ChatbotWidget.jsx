import { useState } from 'react';
import { chatbotService } from '../../services/chatbotService';

function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      message: 'Hello! How can I help you?',
    },
  ]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const text = input.trim();

    setMessages((previous) => [
      ...previous,
      { sender: 'user', message: text },
    ]);
    setInput('');

    try {
      const response = await chatbotService.sendMessage(text);
      setMessages((previous) => [
        ...previous,
        {
          sender: 'bot',
          message: response.reply || 'Our team will assist you shortly.',
        },
      ]);
    } catch {
      setMessages((previous) => [
        ...previous,
        {
          sender: 'bot',
          message: 'Unable to connect. Please try again later.',
        },
      ]);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="w-80 h-96 bg-white rounded-xl shadow-xl mb-3 flex flex-col">
          <div className="bg-blue-600 text-white p-4 rounded-t-xl flex justify-between">
            <span>Support Chat</span>
            <button onClick={() => setOpen(false)}>×</button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`p-2 rounded text-sm ${
                  message.sender === 'user'
                    ? 'bg-blue-100 ml-8'
                    : 'bg-gray-100 mr-8'
                }`}
              >
                {message.message}
              </div>
            ))}
          </div>

          <div className="p-3 border-t flex gap-2">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => event.key === 'Enter' && sendMessage()}
              placeholder="Type a message"
              className="flex-1 border rounded px-2 py-1"
            />
            <button
              onClick={sendMessage}
              className="px-3 py-1 bg-blue-600 text-white rounded"
            >
              Send
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((previous) => !previous)}
        className="w-14 h-14 rounded-full bg-blue-600 text-white shadow-lg"
      >
        Chat
      </button>
    </div>
  );
}

export default ChatbotWidget;