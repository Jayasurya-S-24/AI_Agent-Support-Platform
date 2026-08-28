import ChatbotWidget from '../../components/customer/ChatbotWidget';

function SupportChat() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Support Chat</h1>

      <div className="bg-white rounded-xl shadow p-8">
        <p className="text-gray-600">
          Use the chat button in the bottom-right corner to contact support.
        </p>
      </div>

      <ChatbotWidget />
    </div>
  );
}

export default SupportChat;