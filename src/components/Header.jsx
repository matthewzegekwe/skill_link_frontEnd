import React from 'react';
import { Menu, User } from 'lucide-react';

const Header = ({ title, setIsMenuOpen }) => (
  <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200">
    <button onClick={() => setIsMenuOpen(v => !v)} className="lg:hidden text-gray-600">
      <Menu size={24} />
    </button>
    <h1 className="text-2xl font-bold text-gray-800 flex-grow text-center">{title}</h1>
    <button className="text-gray-600">
      <User size={24} />
    </button>
  </div>
);

export default Header;
