import React from "react";

export default function InvoiceList({ orders }) {
  if (orders.length === 0)
    return <p className="text-center text-gray-400">No invoices yet.</p>;

  return (
    <div className="overflow-y-auto flex-1 p-4">
      <h2 className="text-xl font-bold mb-4 text-center">Invoice List</h2>
      <div className="flex flex-col gap-3">
        {orders.map((o) => (
          <div key={o.id} className="bg-gray-900 text-white p-3 rounded-lg">
            <p>Order ID: {o.id}</p>
            <p>Customer: {o.customer}</p>
            <p>Total: ₹{o.total}</p>
          </div>
        ))}
      </div>
    </div>
  );
}