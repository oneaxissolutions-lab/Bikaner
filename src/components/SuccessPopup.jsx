import React from "react";
import jsPDF from "jspdf";

export default function SuccessPopup({ order, onClose }) {
  if (!order) return null;

  const downloadInvoice = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Invoice", 105, 15, { align: "center" });
    doc.setFontSize(12);
    doc.text(`Order ID: ${order.id}`, 10, 30);
    doc.text(`Customer: ${order.customer}`, 10, 40);
    doc.text(`Mobile: ${order.mobile}`, 10, 50);
    doc.text(`Payment: ${order.paymentMethod}`, 10, 60);
    let y = 70;
    order.items.forEach((item, i) => {
      doc.text(`${i + 1}. ${item.name} x${item.qty} - ₹${item.price * item.qty}`, 10, y);
      y += 10;
    });
    doc.text(`Total: ₹${order.total}`, 10, y + 10);
    doc.save(`Invoice_${order.id}.pdf`);
  };

  const printInvoice = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Invoice", 105, 15, { align: "center" });
    doc.setFontSize(12);
    doc.text(`Order ID: ${order.id}`, 10, 30);
    doc.text(`Customer: ${order.customer}`, 10, 40);
    doc.text(`Mobile: ${order.mobile}`, 10, 50);
    doc.text(`Payment: ${order.paymentMethod}`, 10, 60);
    let y = 70;
    order.items.forEach((item, i) => {
      doc.text(`${i + 1}. ${item.name} x${item.qty} - ₹${item.price * item.qty}`, 10, y);
      y += 10;
    });
    doc.autoPrint();
    window.open(doc.output("bloburl"), "_blank");
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" onClick={onClose}>
      <div
        className="bg-[#111] text-yellow-400 p-6 rounded-2xl w-[400px] max-w-[95%] flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold text-center">✅ Order Successful!</h2>
        <p>Order ID: <span className="font-semibold">{order.id}</span></p>
        <p>Customer: <span className="font-semibold">{order.customer}</span></p>
        <p>Total: <span className="font-bold">₹{order.total}</span></p>

        <div className="flex flex-col sm:flex-row gap-2 mt-4">
          <button
            className="flex-1 py-2 bg-yellow-400 text-black font-bold rounded-lg hover:bg-red-700 hover:text-white transition"
            onClick={printInvoice}
          >
            🖨 Print Invoice
          </button>
          <button
            className="flex-1 py-2 bg-yellow-400 text-black font-bold rounded-lg hover:bg-red-700 hover:text-white transition"
            onClick={downloadInvoice}
          >
            💾 Download Invoice
          </button>
        </div>

        <button
          className="mt-4 py-2 bg-gray-600 text-gray-300 font-bold rounded-lg hover:bg-red-700 hover:text-white transition"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
}