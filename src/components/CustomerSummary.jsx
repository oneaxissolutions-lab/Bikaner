import React from "react";

export default function CustomerSummary({ orders }) {
  if (orders.length === 0)
    return <p className="text-center text-gray-400">No customer data yet.</p>;

  const lastOrder = orders[orders.length - 1];

  return (
    <div className="overflow-y-auto flex-1 p-4">
      <h2 className="text-xl font-bold mb-4 text-center">Last Customer</h2>
      <div className="bg-gray-900 text-white p-4 rounded-lg">
        <p>Customer: {lastOrder.customer}</p>
        <p>Mobile: {lastOrder.mobile}</p>
        <p>Payment: {lastOrder.paymentMethod}</p>
        <p>Total: ₹{lastOrder.total}</p>
      </div>
    </div>
  );
}