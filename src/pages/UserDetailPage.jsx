import React from 'react';
import { ArrowLeft, MapPin, Star } from 'lucide-react';

const UserDetailPage = ({ user, onBack, setShowHireModal, setChatPartner, handlePageChange, showHireModal, HireModal }) => (
  <div className="p-4 sm:p-6 lg:p-8 space-y-6">
    <div className="flex items-center space-x-4 mb-4">
      <button onClick={onBack} className="text-gray-600 hover:text-gray-800 transition-colors">
        <ArrowLeft size={24} />
      </button>
      <h2 className="text-2xl font-bold text-gray-800">{user.name}'s Profile</h2>
    </div>
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
      <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-indigo-200 shadow-md flex-shrink-0">
          <img src={user.avatar} alt="User Profile" className="w-full h-full object-cover" />
        </div>
        <div className="text-center sm:text-left">
          <h2 className="text-3xl font-bold text-gray-800">{user.name}</h2>
          <p className="text-xl text-indigo-600 font-medium mt-1">{user.title}</p>
          <div className="flex items-center justify-center sm:justify-start text-gray-500 mt-2 space-x-2">
            <MapPin size={16} />
            <span>{user.location}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row items-center sm:justify-around text-center sm:text-left space-y-4 sm:space-y-0 mt-4">
        <div className="flex items-center space-x-2">
          <Star size={20} className="text-yellow-400" fill="currentColor" />
          <span className="font-bold text-gray-800">{user.rating}</span>
          <span className="text-sm text-gray-500">({user.reviews} reviews)</span>
        </div>
        <div className="flex space-x-4">
          <button
            onClick={() => setShowHireModal(true)}
            className="bg-indigo-600 text-white px-6 py-2 rounded-full font-semibold shadow-md hover:bg-indigo-700 transition-colors"
          >
            Hire
          </button>
          <button
            onClick={() => {
              setChatPartner(user);
              handlePageChange('chat');
            }}
            className="bg-white border border-gray-300 text-gray-700 px-6 py-2 rounded-full font-semibold shadow-md hover:bg-gray-100 transition-colors"
          >
            Message
          </button>
        </div>
      </div>
    </div>
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
      <h3 className="text-xl font-bold text-gray-800">Skills</h3>
      <div className="flex flex-wrap gap-2">
        {user.skills.map((skill, index) => (
          <span key={index} className="bg-indigo-100 text-indigo-600 text-sm font-medium px-4 py-1.5 rounded-full">
            {skill}
          </span>
        ))}
      </div>
    </div>
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
      <h3 className="text-xl font-bold text-gray-800">Portfolio</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {user.portfolio.map((imgUrl, index) => (
          <div key={index} className="rounded-xl overflow-hidden shadow-md">
            <img src={imgUrl} alt={`Portfolio item ${index + 1}`} className="w-full h-48 object-cover transition-transform transform hover:scale-105" />
          </div>
        ))}
      </div>
    </div>
    {showHireModal && <HireModal user={user} onClose={() => setShowHireModal(false)} onConfirm={() => { setShowHireModal(false); setChatPartner(user); handlePageChange('chat'); }} />}
  </div>
);

export default UserDetailPage;
