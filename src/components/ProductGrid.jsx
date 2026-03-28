import React from "react";

export default function ProductGrid({ products, addToCart, lastScanned }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-6 overflow-y-auto scrollbar-hide">
      {products.map((p) => (
        <div
          key={p.id}
          className={`bg-white rounded-lg shadow-lg p-5 flex flex-col items-center cursor-pointer transform transition duration-200 ${
            lastScanned === p.id ? "scale-105 border-2 border-green-500" : ""
          }`}
          onClick={() => addToCart(p)}
        >
          <img
            src={p.image}
            alt={p.name}
            className="w-36 h-36 object-cover mb-4 rounded"
          />
          <h3 className="text-lg font-semibold text-gray-800 mb-2 text-center">{p.name}</h3>
          <p className="text-yellow-600 font-bold mb-3">₹{p.price}</p>
          <button
            onClick={() => addToCart(p)}
            className="bg-red-700 hover:bg-red-800 text-white font-bold py-2 px-4 rounded mt-auto w-full"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}