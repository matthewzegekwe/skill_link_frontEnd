import React, { useState } from "react";

const dummyTransactions = [
  { id: "0x1", date: "2024-06-01", amount: "₦ 5,000", type: "Deposit", status: "Success" },
  { id: "0x2", date: "2024-06-02", amount: "₦ 2,000", type: "Withdraw", status: "Pending" },
  { id: "0x3", date: "2024-06-03", amount: "₦ 1,500", type: "Deposit", status: "Success" },
  { id: "0x4", date: "2024-06-04", amount: "₦ 3,000", type: "Withdraw", status: "Success" },
];

const AllTransactions = () => {
  const [filter, setFilter] = useState("");
  const filtered = filter
    ? dummyTransactions.filter((txn) =>
        txn.type.toLowerCase().includes(filter.toLowerCase()) ||
        txn.status.toLowerCase().includes(filter.toLowerCase())
      )
    : dummyTransactions;

  const handleGenerateStatement = () => {
    alert("Statement generated! (Demo only)");
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => window.location.hash = '#/wallet'}
          className="bg-gray-200 text-gray-700 px-4 py-2 rounded-full font-semibold hover:bg-gray-300 transition-colors"
        >
          &larr; Back to Wallet
        </button>
        <h2 className="text-2xl font-bold text-gray-800">All Transactions</h2>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Filter by type or status..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={handleGenerateStatement}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-indigo-700 transition-colors"
          >
            Generate Statement
          </button>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-4 text-gray-400">No transactions found.</td>
                </tr>
              ) : (
                filtered.map((txn) => (
                  <tr key={txn.id}>
                    <td className="px-4 py-2 whitespace-nowrap">{txn.date}</td>
                    <td className="px-4 py-2 whitespace-nowrap">{txn.type}</td>
                    <td className="px-4 py-2 whitespace-nowrap">{txn.amount}</td>
                    <td className="px-4 py-2 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        txn.status === 'Success' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {txn.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AllTransactions;
