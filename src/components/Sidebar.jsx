import React from "react";
import {
  Home, User, FolderKanban, Briefcase, X, BarChart2, MessageCircle, Bell, Settings,
  HelpCircle, ClipboardList, Star, Heart, LogOut
} from "lucide-react";

const Sidebar = ({ isMenuOpen, setIsMenuOpen, currentPage, handlePageChange }) => (
  <div className={`fixed inset-y-0 left-0 bg-red border-r border-gray-200 p-4 shadow-xl transition-transform transform ${
    isMenuOpen ? 'translate-x-0' : '-translate-x-full'
  } lg:relative lg:translate-x-0 lg:shadow-none lg:w-64 lg:flex-shrink-0 z-50 flex flex-col`}>
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-2xl font-bold text-indigo-600">SkillLink</h2>
      <button onClick={() => setIsMenuOpen(false)} className="lg:hidden text-gray-600">
        <X size={24} />
      </button>
    </div>
    <nav className="flex flex-col space-y-2 flex-grow">
      <button onClick={() => { window.location.hash = '#/home'; }} className={`flex items-center p-3 rounded-lg transition-colors font-medium ${currentPage === 'home' ? 'bg-indigo-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}><Home size={20} className="mr-3" /> Home</button>
      <button onClick={() => { window.location.hash = '#/dashboard'; }} className={`flex items-center p-3 rounded-lg transition-colors font-medium ${currentPage === 'dashboard' ? 'bg-indigo-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}><BarChart2 size={20} className="mr-3" /> Dashboard</button>
      <button onClick={() => { window.location.hash = '#/profile'; }} className={`flex items-center p-3 rounded-lg transition-colors font-medium ${currentPage === 'profile' ? 'bg-indigo-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}><User size={20} className="mr-3" /> Profile</button>
      <button onClick={() => { window.location.hash = '#/projects'; }} className={`flex items-center p-3 rounded-lg transition-colors font-medium ${currentPage === 'projects' ? 'bg-indigo-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}><FolderKanban size={20} className="mr-3" /> Projects</button>
      <button onClick={() => { window.location.hash = '#/wallet'; }} className={`flex items-center p-3 rounded-lg transition-colors font-medium ${currentPage === 'wallet' ? 'bg-indigo-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}><Briefcase size={20} className="mr-3" /> Wallet</button>
      <button onClick={() => { window.location.hash = '#/messages'; }} className={`flex items-center p-3 rounded-lg transition-colors font-medium ${currentPage === 'messages' ? 'bg-indigo-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}><MessageCircle size={20} className="mr-3" /> Messages</button>
      <button onClick={() => { window.location.hash = '#/notifications'; }} className={`flex items-center p-3 rounded-lg transition-colors font-medium ${currentPage === 'notifications' ? 'bg-indigo-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}><Bell size={20} className="mr-3" /> Notifications</button>
      <button onClick={() => { window.location.hash = '#/orders'; }} className={`flex items-center p-3 rounded-lg transition-colors font-medium ${currentPage === 'orders' ? 'bg-indigo-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}><ClipboardList size={20} className="mr-3" /> My Orders</button>
      <button onClick={() => { window.location.hash = '#/services'; }} className={`flex items-center p-3 rounded-lg transition-colors font-medium ${currentPage === 'services' ? 'bg-indigo-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}><Star size={20} className="mr-3" /> My Services</button>
      <button onClick={() => { window.location.hash = '#/favorites'; }} className={`flex items-center p-3 rounded-lg transition-colors font-medium ${currentPage === 'favorites' ? 'bg-indigo-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}><Heart size={20} className="mr-3" /> Favorites</button>
      <button onClick={() => { window.location.hash = '#/analytics'; }} className={`flex items-center p-3 rounded-lg transition-colors font-medium ${currentPage === 'analytics' ? 'bg-indigo-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}><BarChart2 size={20} className="mr-3" /> Analytics</button>
      <button onClick={() => { window.location.hash = '#/settings'; }} className={`flex items-center p-3 rounded-lg transition-colors font-medium ${currentPage === 'settings' ? 'bg-indigo-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}><Settings size={20} className="mr-3" /> Settings</button>
      <button onClick={() => { window.location.hash = '#/support'; }} className={`flex items-center p-3 rounded-lg transition-colors font-medium ${currentPage === 'support' ? 'bg-indigo-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}><HelpCircle size={20} className="mr-3" /> Support</button>
      <button onClick={() => { window.location.hash = '#/logout'; }} className="flex items-center p-3 rounded-lg transition-colors font-medium text-gray-600 hover:bg-gray-100"><LogOut size={20} className="mr-3" /> Logout</button>
    </nav>
    <div className="mt-auto pt-4 border-t border-blue-400">
      <footer>
        <p>&copy; {new Date().getFullYear()} SkillLink. All rights reserved.</p>
      </footer>
    </div>
  </div>
);

export default Sidebar;