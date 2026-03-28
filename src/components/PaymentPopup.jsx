import React, { useState } from "react";

export default function PaymentPopup({ total, onClose, onConfirm }) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cash");

  const handleConfirm = () => {
    if (!name || !mobile) return alert("Enter Name & Mobile");
    onConfirm({ name, mobile, paymentMethod });
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-[#111] text-yellow-400 p-6 rounded-2xl w-[400px] max-w-[95%] flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-2xl font-bold text-center">💳 Payment Details</h3>

        <input
          className="px-3 py-2 rounded-lg bg-[#222] text-white outline-none"
          placeholder="👤 Customer Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="px-3 py-2 rounded-lg bg-[#222] text-white outline-none"
          placeholder="📱 Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        <div className="flex flex-col sm:flex-row gap-2 mt-2">
          {["cash", "card", "upi"].map((method) => (
            <button
              key={method}
              className={`flex-1 py-2 rounded-lg font-bold transition ${
                paymentMethod === method
                  ? "bg-yellow-400 text-black"
                  : "bg-gray-700 text-gray-300 hover:bg-yellow-400 hover:text-black"
              }`}
              onClick={() => setPaymentMethod(method)}
            >
              {method === "cash" && "💵 Cash"}
              {method === "card" && "💳 Card"}
              {method === "upi" && "📱 UPI"}
            </button>
          ))}
        </div>

        <h4 className="font-bold text-center">Total: ₹{total}</h4>

        <button
          className="w-full py-2 bg-yellow-400 text-black font-bold rounded-lg hover:bg-red-700 hover:text-white transition"
          onClick={handleConfirm}
        >
          Confirm Payment
        </button>

        <button
          className="w-full py-2 bg-gray-600 text-gray-300 font-bold rounded-lg hover:bg-red-700 hover:text-white transition"
          onClick={onClose}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}