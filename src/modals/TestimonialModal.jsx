import React from 'react';
import { X, ClipboardCopy } from 'lucide-react';

const TestimonialModal = ({ text, onClose }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };
  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-800">Generated Testimonial</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={24} />
          </button>
        </div>
        <div className="p-4 bg-gray-100 rounded-lg mb-4">
          <p className="text-gray-700 italic">"{text}"</p>
        </div>
        <div className="flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            Close
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center px-4 py-2 text-white bg-indigo-600 rounded-full font-semibold hover:bg-indigo-700 transition-colors"
          >
            <ClipboardCopy size={16} className="mr-2" /> Copy to Clipboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestimonialModal;
