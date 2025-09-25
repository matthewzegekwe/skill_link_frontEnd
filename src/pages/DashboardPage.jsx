import React from "react";
import { User, FolderKanban, Briefcase, MessageCircle, Star } from "lucide-react";

const stats = [
  {
    label: "Total Projects",
    value: 12,
    icon: <FolderKanban size={28} className="text-indigo-600" />,
  },
  {
    label: "Wallet Balance",
    value: "₦ 111,000,500",
    icon: <Briefcase size={28} className="text-green-600" />,
  },
  {
    label: "Messages",
    value: 8,
    icon: <MessageCircle size={28} className="text-blue-600" />,
  },
  {
    label: "Average Rating",
    value: "4.8",
    icon: <Star size={28} className="text-yellow-400" fill="currentColor" />,
  },
];

const quickLinks = [
  { label: "View Profile", hash: "#/profile", icon: <User size={20} /> },
  { label: "My Projects", hash: "#/projects", icon: <FolderKanban size={20} /> },
  { label: "Wallet", hash: "#/wallet", icon: <Briefcase size={20} /> },
  { label: "Messages", hash: "#/messages", icon: <MessageCircle size={20} /> },
];

const DashboardPage = () => (
  <div className="p-4 sm:p-8 space-y-8">
    <h2 className="text-2xl font-bold text-indigo-700 mb-4">Dashboard Overview</h2>
    {/* Stats */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, idx) => (
        <div key={idx} className="bg-white rounded-xl shadow p-6 flex items-center space-x-4">
          <div>{stat.icon}</div>
          <div>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-gray-500 text-sm">{stat.label}</div>
          </div>
        </div>
      ))}
    </div>
    {/* Quick Links */}
    <div>
      <h3 className="text-lg font-semibold mb-3 text-gray-700">Quick Links</h3>
      <div className="flex flex-wrap gap-4">
        {quickLinks.map((link, idx) => (
          <a
            key={idx}
            href={link.hash}
            className="flex items-center bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg font-medium shadow transition"
          >
            {link.icon}
            <span className="ml-2">{link.label}</span>
          </a>
        ))}
      </div>
    </div>
    {/* Recent Activity (placeholder) */}
    <div>
      <h3 className="text-lg font-semibold mb-3 text-gray-700">Recent Activity</h3>
      <ul className="bg-white rounded-xl shadow p-6 space-y-2 text-gray-600">
        <li>• You completed the project <span className="font-semibold">Brand Identity Kit</span>.</li>
        <li>• You received a new message from <span className="font-semibold">Sarah Ade</span>.</li>
        <li>• Wallet funded with <span className="font-semibold">₦ 50,000</span>.</li>
        <li>• You received a 5-star review from <span className="font-semibold">Jane Doe</span>.</li>
      </ul>
    </div>
  </div>
);

export default DashboardPage;