import React from "react";
import { MessageCircle, User } from "lucide-react";

const mockChats = [
  {
    id: 1,
    name: "Sarah Ade",
    lastMessage: "Thanks for the update!",
    time: "2m ago",
    unread: true,
  },
  {
    id: 2,
    name: "David Mark",
    lastMessage: "Can you send the logo files?",
    time: "10m ago",
    unread: false,
  },
  {
    id: 3,
    name: "Jane Doe",
    lastMessage: "Payment received, thank you!",
    time: "1h ago",
    unread: false,
  },
];

const mockNotifications = [
  {
    id: 1,
    message: "You received a new message from Sarah Ade.",
    time: "2m ago",
  },
  {
    id: 2,
    message: "Your project 'Brand Identity Kit' was marked as completed.",
    time: "1d ago",
  },
];

const MessagesPage = ({ onSelectChat }) => (
  <div className="p-4 sm:p-8 space-y-8">
    <h2 className="text-2xl font-bold text-indigo-700 mb-4 flex items-center">
      <MessageCircle className="mr-2" /> Messages
    </h2>
    {/* Chats */}
    <div>
      <h3 className="text-lg font-semibold mb-3 text-gray-700">Chats</h3>
      <ul className="bg-white rounded-xl shadow p-4 divide-y">
        {mockChats.map(chat => (
          <li
            key={chat.id}
            className={`flex items-center py-3 cursor-pointer ${chat.unread ? "bg-indigo-50" : ""} hover:bg-indigo-100`}
            onClick={() => onSelectChat(chat)}
          >
            <User className="w-10 h-10 text-indigo-400 mr-4" />
            <div className="flex-1">
              <div className="font-semibold text-gray-800">{chat.name}</div>
              <div className="text-gray-500 text-sm">{chat.lastMessage}</div>
            </div>
            <div className="text-xs text-gray-400">{chat.time}</div>
            {chat.unread && <span className="ml-2 w-2 h-2 bg-indigo-500 rounded-full inline-block"></span>}
          </li>
        ))}
      </ul>
    </div>
    {/* Notifications */}
    <div>
      <h3 className="text-lg font-semibold mb-3 text-gray-700">Notifications</h3>
      <ul className="bg-white rounded-xl shadow p-4 divide-y">
        {mockNotifications.map(note => (
          <li key={note.id} className="py-3 flex items-center">
            <span className="w-2 h-2 bg-indigo-400 rounded-full mr-3"></span>
            <div className="flex-1">
              <div className="text-gray-700">{note.message}</div>
              <div className="text-xs text-gray-400">{note.time}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default MessagesPage;