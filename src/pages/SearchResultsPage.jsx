import React from 'react';
import { X, Star } from 'lucide-react';

const SearchResultsPage = ({ searchTerm, onBack, mockSearchResults, setSelectedUser, handlePageChange }) => (
  <div className="p-4 sm:p-6 lg:p-8 space-y-6">
    <div className="flex items-center space-x-4 mb-4">
      <button onClick={onBack} className="text-gray-600 hover:text-gray-800 transition-colors">
        <X size={24} />
      </button>
      <h2 className="text-2xl font-bold text-gray-800">Results for "{searchTerm}"</h2>
    </div>
    {mockSearchResults.length > 0 ? (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockSearchResults.map((result) => (
          <button key={result.id} onClick={() => { setSelectedUser(result); handlePageChange('user_detail'); }} className="text-left bg-white rounded-2xl shadow-lg p-6 flex items-center space-x-4 hover:shadow-xl transition-shadow cursor-pointer">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-indigo-200 flex-shrink-0">
              <img src={result.avatar} alt={result.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-grow">
              <h3 className="text-lg font-bold text-gray-800">{result.name}</h3>
              <p className="text-sm text-indigo-600 font-medium">{result.title}</p>
              <div className="flex items-center text-gray-500 mt-1">
                <Star size={14} className="text-yellow-400 mr-1" fill="currentColor" />
                <span className="text-xs font-medium">{result.rating} ({result.reviews})</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    ) : (
      <div className="text-center text-gray-500 p-8 rounded-xl bg-white shadow-lg">
        No results found for "{searchTerm}".
      </div>
    )}
  </div>
);

export default SearchResultsPage;
