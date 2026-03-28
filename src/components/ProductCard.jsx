import React from "react";

export default function ProductCard({ product, addToCart, highlight }) {
  return (
    <div
      className={`p-4 rounded-xl cursor-pointer text-white bg-gray-900 transition-transform ${
        highlight ? "border-4 border-green-500 scale-105" : "border-none"
      }`}
      onClick={() => addToCart(product)}
    >
      <h4 className="font-bold text-lg">{product.name}</h4>
      <p className="mt-2">₹{product.price}</p>
    </div>
  );
}