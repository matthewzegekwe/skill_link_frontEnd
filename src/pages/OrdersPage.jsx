import React from "react";
import { Briefcase, CheckCircle, Clock } from "lucide-react";

const mockOrders = [
  {
    id: 1,
    service: "Logo Design",
    provider: "Sarah Ade",
    status: "Completed",
    date: "2024-06-01",
    amount: "₦ 30,000",
  },
  {
    id: 2,
    service: "Website Development",
    provider: "David Mark",
    status: "In Progress",
    date: "2024-06-10",
    amount: "₦ 120,000",
  },
  {
    id: 3,
    service: "Business Card Printing",
    provider: "Jane Doe",
    status: "Completed",
    date: "2024-05-20",
    amount: "₦ 10,000",
  },
];

const statusStyles = {
  "Completed": "text-green-600 bg-green-100",
  "In Progress": "text-yellow-700 bg-yellow-100",
};

const OrdersPage = () => (
  <div className="p-4 sm:p-8 space-y-8">
    <h2 className="text-2xl font-bold text-indigo-700 mb-4 flex items-center">
      <Briefcase className="mr-2" /> My Orders / Hires
    </h2>
    <div className="bg-white rounded-xl shadow p-6">
      <table className="w-full text-left">
        <thead>
          <tr className="text-gray-600 border-b">
            <th className="py-2">Service</th>
            <th className="py-2">Provider</th>
            <th className="py-2">Date</th>
            <th className="py-2">Amount</th>
            <th className="py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {mockOrders.map(order => (
            <tr key={order.id} className="border-b last:border-b-0">
              <td className="py-3">{order.service}</td>
              <td className="py-3">{order.provider}</td>
              <td className="py-3">{order.date}</td>
              <td className="py-3">{order.amount}</td>
              <td className="py-3">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[order.status]}`}>
                  {order.status === "Completed" ? (
                    <CheckCircle size={16} className="mr-1" />
                  ) : (
                    <Clock size={16} className="mr-1" />
                  )}
                  {order.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {mockOrders.length === 0 && (
        <div className="text-gray-500 text-center py-8">No orders yet.</div>
      )}
    </div>
  </div>
);

export default OrdersPage;