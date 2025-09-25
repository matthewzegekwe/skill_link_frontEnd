import React from 'react';
import TxnHistory from '../components/TxnHistory';

const WalletPage = () => (
  <div className="p-4 sm:p-6 lg:p-8 space-y-6">
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
      <h3 className="text-2xl font-bold text-gray-800">Wallet Overview</h3>
      <p className="text-sm text-gray-500">This is where you would manage your funds, payments, and withdrawals.</p>
      <div className="bg-indigo-50 p-4 rounded-xl text-center">
        <p className="text-gray-600">Current Balance</p>
        <p className="text-3xl font-extrabold text-indigo-600 mt-1">₦ 12,500</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <button className="bg-indigo-600 text-white px-4 py-3 rounded-full font-semibold shadow-md hover:bg-indigo-700 transition-colors">
          Deposit
        </button>
        <button className="bg-white border border-gray-300 text-gray-700 px-4 py-3 rounded-full font-semibold shadow-md hover:bg-gray-100 transition-colors">
          Withdraw
        </button>
      </div>
      
    </div>
    <TxnHistory />

    <div className="mt-4 flex justify-end">
        <button
          className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full font-semibold shadow hover:bg-indigo-200 transition-colors"
          onClick={() => window.location.hash = '#/all-transactions'}
        >
          View All History
        </button>
      </div>
  </div>
);

export default WalletPage;
