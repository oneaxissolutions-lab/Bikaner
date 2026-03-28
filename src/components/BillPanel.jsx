import React from "react";

export default function BillPanel({ cart, updateQty, total, onPay }) {
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const tax = subtotal * 0.05;
  const grandTotal = subtotal + tax;

  return (
    <div
      className="
        fixed right-0 top-[60px] h-[calc(100vh-60px)]
        w-[320px] bg-black text-yellow-400
        flex flex-col p-4 border-l-2 border-yellow-400
        md:w-[260px]
        max-[480px]:bottom-[60px] max-[480px]:top-auto
        max-[480px]:w-full max-[480px]:h-[45%]
        max-[480px]:border-l-0 max-[480px]:border-t-2
        max-[480px]:rounded-t-2xl
        z-40
      "
    >
      <h3 className="text-center mb-2 text-yellow-400 font-bold">
        🧾 Current Bill
      </h3>

      <div className="flex-1 overflow-y-auto flex flex-col gap-2 scrollbar-hide">
        {cart.length === 0 ? (
          <p className="text-center text-gray-400">Cart Empty</p>
        ) : (
          cart.map((c) => (
            <div
              key={c.id}
              className="flex justify-between items-center bg-[#111] p-2 rounded-lg border border-[#222] md:flex-col md:items-start md:gap-1"
            >
              <span>{c.name}</span>
              <div className="flex items-center">
                <button
                  onClick={() => updateQty(c.id, -1)}
                  className="px-2 py-1 mx-1 bg-red-700 text-white rounded"
                >
                  -
                </button>
                <span>{c.qty}</span>
                <button
                  onClick={() => updateQty(c.id, 1)}
                  className="px-2 py-1 mx-1 bg-yellow-400 text-black rounded"
                >
                  +
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-2 border-t border-gray-700 pt-2">
        <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
        <p>GST (5%): ₹{tax.toFixed(2)}</p>

        <h2 className="text-white font-bold my-2">
          Total: ₹{grandTotal.toFixed(2)}
        </h2>

        <button
          className="
            w-full py-3 font-bold rounded-lg
            bg-yellow-400 text-black
            hover:bg-red-700 hover:text-white
            disabled:bg-gray-600 disabled:text-gray-400
          "
          disabled={!cart.length}
          onClick={onPay}
        >
          Pay Now ₹{grandTotal.toFixed(2)}
        </button>
      </div>
    </div>
  );
}