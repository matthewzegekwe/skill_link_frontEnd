import React from 'react';
import { X, Check } from 'lucide-react';

const HireModal = ({ user, onClose, onConfirm }) => (
  <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
    <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl text-center">
      <div className="flex justify-end">
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
          <X size={24} />
        </button>
      </div>
      <div className="text-center">
        <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mx-auto mb-4">
          <Check size={32} className="text-green-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Hire {user.name}</h3>
        <p className="text-gray-600 mb-4">
          You're about to hire {user.name} for their services. A chat will be started to finalize the details.
        </p>
        <div className="flex justify-center space-x-4">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-white bg-indigo-600 rounded-full font-semibold hover:bg-indigo-700 transition-colors"
          >
            Confirm & Start Chat
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default HireModal;
