import React, { useState } from 'react';
import { X, Send } from 'lucide-react';

const ChatPage = ({ partner, setChatPartner }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: `Hello ${partner.name}, I saw your profile and I'd like to discuss a project.`, sender: 'client' },
    { id: 2, text: `Hi there! Thanks for reaching out. I'm available to chat. What did you have in mind?`, sender: 'you' },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      setMessages([...messages, { id: messages.length + 1, text: newMessage, sender: 'you' }]);
      setNewMessage('');
    }
  };

  const MessageBubble = ({ text, sender }) => (
    <div className={`flex ${sender === 'you' ? 'justify-end' : 'justify-start'}`}>
      <div className={`p-3 rounded-2xl max-w-xs sm:max-w-md ${
        sender === 'you' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'
      }`}>
        {text}
      </div>
    </div>
  );

  return (
    <div className="p-4 sm:p-6 lg:p-8 flex flex-col h-full">
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-lg mb-4">
        <button onClick={() => setChatPartner(null)} className="text-gray-600 hover:text-gray-800 transition-colors">
          <X size={24} />
        </button>
        <h3 className="text-xl font-bold text-gray-800">{partner.name}</h3>
        <div className="w-6" />
      </div>
      <div className="flex-1 overflow-y-auto space-y-4 p-4 rounded-2xl bg-white shadow-lg">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} text={msg.text} sender={msg.sender} />
        ))}
      </div>
      <form onSubmit={handleSendMessage} className="mt-4 flex space-x-2">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 rounded-full border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-3 px-5"
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white rounded-full p-4 shadow-md hover:bg-indigo-700 transition-colors"
        >
          <Send size={24} />
        </button>
      </form>
    </div>
  );
};

export default ChatPage;
