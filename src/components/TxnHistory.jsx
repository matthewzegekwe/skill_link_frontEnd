import React from "react";

const dummyTransactions = [
  {
    id: "0x1",
    date: "2024-06-01",
    amount: "₦ 5,000",
    type: "Deposit",
    status: "Success",
  },
  {
    id: "0x2",
    date: "2024-06-02",
    amount: "₦ 2,000",
    type: "Withdraw",
    status: "Pending",
  },
  {
    id: "0x3",
    date: "2024-06-03",
    amount: "₦ 1,500",
    type: "Deposit",
    status: "Success",
  },
];

const TxnHistory = () => (
  <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
    <h3 className="text-xl font-bold text-gray-800 mb-4">Transaction History</h3>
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
          {dummyTransactions.map((txn) => (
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
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default TxnHistory;
