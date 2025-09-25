import React from "react";
import { Bell } from "lucide-react";

const mockNotifications = [
  {
    id: 1,
    message: "You received a new message from Sarah Ade.",
    time: "2m ago",
    type: "message",
  },
  {
    id: 2,
    message: "Your project 'Brand Identity Kit' was marked as completed.",
    time: "1d ago",
    type: "project",
  },
  {
    id: 3,
    message: "Payment of ₦50,000 received.",
    time: "2d ago",
    type: "payment",
  },
  {
    id: 4,
    message: "You received a 5-star review from Jane Doe.",
    time: "3d ago",
    type: "review",
  },
];

const typeColors = {
  message: "bg-blue-100 text-blue-700",
  project: "bg-green-100 text-green-700",
  payment: "bg-yellow-100 text-yellow-700",
  review: "bg-indigo-100 text-indigo-700",
};

const NotificationsPage = () => (
  <div className="p-4 sm:p-8 space-y-8">
    <h2 className="text-2xl font-bold text-indigo-700 mb-4 flex items-center">
      <Bell className="mr-2" /> Notifications
    </h2>
    <div className="bg-white rounded-xl shadow p-6">
      <ul className="divide-y">
        {mockNotifications.map(note => (
          <li key={note.id} className="py-4 flex items-center">
            <span className={`w-3 h-3 rounded-full mr-4 ${typeColors[note.type]}`}></span>
            <div className="flex-1">
              <div className="text-gray-800">{note.message}</div>
              <div className="text-xs text-gray-400">{note.time}</div>
            </div>
          </li>
        ))}
      </ul>
      {mockNotifications.length === 0 && (
        <div className="text-gray-500 text-center py-8">No notifications yet.</div>
      )}
    </div>
  </div>
);

export default NotificationsPage;