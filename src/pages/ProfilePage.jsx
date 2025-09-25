import React from 'react';
import { MapPin, Star, Sparkles, Plus } from 'lucide-react';

const ProfilePage = ({ userProfile, generateBio, isGeneratingBio, setChatPartner, handlePageChange }) => (
  <div className="p-4 sm:p-6 lg:p-8 space-y-6">
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
      <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-indigo-200 shadow-md flex-shrink-0">
          <img src="https://placehold.co/128x128/9CA3AF/ffffff?text=JD" alt="User Profile" className="w-full h-full object-cover" />
        </div>
        <div className="text-center sm:text-left">
          <h2 className="text-3xl font-bold text-gray-800">{userProfile.name}</h2>
          <p className="text-xl text-indigo-600 font-medium mt-1">{userProfile.title}</p>
          <div className="flex items-center justify-center sm:justify-start text-gray-500 mt-2 space-x-2">
            <MapPin size={16} />
            <span>{userProfile.location}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row items-center sm:justify-around text-center sm:text-left space-y-4 sm:space-y-0 mt-4">
        <div className="flex items-center space-x-2">
          <Star size={20} className="text-yellow-400" fill="currentColor" />
          <span className="font-bold text-gray-800">{userProfile.rating}</span>
          <span className="text-sm text-gray-500">({userProfile.reviews} reviews)</span>
        </div>
        <button
          onClick={() => {
            setChatPartner(userProfile);
            handlePageChange('chat');
          }}
          className="bg-indigo-600 text-white px-6 py-2 rounded-full font-semibold shadow-md hover:bg-indigo-700 transition-colors"
        >
          Message
        </button>
      </div>
    </div>
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
      <h3 className="text-xl font-bold text-gray-800">About Me</h3>
      <p className="text-gray-600 text-sm">
        {userProfile.bio}
      </p>
      <button
        onClick={generateBio}
        disabled={isGeneratingBio}
        className="flex items-center text-indigo-600 text-sm hover:text-indigo-800 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isGeneratingBio ? 'Generating...' : <><Sparkles size={16} className="mr-1" /> Generate Bio ✨</>}
      </button>
    </div>
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
      <h3 className="text-xl font-bold text-gray-800">Skills</h3>
      <div className="flex flex-wrap gap-2">
        {userProfile.skills.map((skill, index) => (
          <span key={index} className="bg-indigo-100 text-indigo-600 text-sm font-medium px-4 py-1.5 rounded-full">
            {skill}
          </span>
        ))}
      </div>
    </div>
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
      <h3 className="text-xl font-bold text-gray-800 flex items-center justify-between">
        Portfolio
        <button className="text-indigo-600 hover:text-indigo-800 transition-colors flex items-center">
          <Plus size={16} className="mr-1" />
          Add New
        </button>
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {userProfile.portfolio.map((imgUrl, index) => (
          <div key={index} className="rounded-xl overflow-hidden shadow-md">
            <img src={imgUrl} alt={`Portfolio item ${index + 1}`} className="w-full h-48 object-cover transition-transform transform hover:scale-105" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default ProfilePage;
