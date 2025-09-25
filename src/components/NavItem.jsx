import React from 'react';

const NavItem = ({ page, icon: Icon, text, currentPage, handlePageChange }) => (
  <button
    onClick={() => handlePageChange(page)}
    className={`flex flex-col items-center justify-center p-2 rounded-lg transition-colors ${
      currentPage === page ? 'bg-indigo-100 text-indigo-600' : 'text-gray-500 hover:bg-gray-100'
    }`}
  >
    <Icon size={24} />
    <span className="text-xs mt-1">{text}</span>
  </button>
);

export default NavItem;
