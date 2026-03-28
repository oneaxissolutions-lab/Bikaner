import { useContext } from "react";
import { Store } from "../context/StoreContext";

export default function Cart() {
  const { cart, setCart } = useContext(Store);

  function changeQty(index, delta) {
    const updated = cart
      .map((item, i) =>
        i === index
          ? { ...item, qty: item.qty + delta }
          : item
      )
      .filter((item) => item.qty > 0);

    setCart(updated);
  }

  return (
    <div
      className="
      bg-black text-yellow-400
      p-4 rounded-xl
      w-full max-w-md mx-auto

      md:max-w-lg
    "
    >
      <h3 className="text-xl font-bold mb-3 text-center">
        🛒 Cart
      </h3>

      {cart.length === 0 ? (
        <p className="text-center text-gray-400">Cart Empty</p>
      ) : (
        cart.map((c, i) => (
          <div
            key={i}
            className="
            flex justify-between items-center
            bg-[#111] p-3 rounded-lg mb-2
            border border-[#222]

            max-[480px]:flex-col max-[480px]:items-start
          "
          >
            {/* ITEM NAME */}
            <div>
              <p className="font-semibold">{c.name}</p>
              <p className="text-sm text-gray-400">
                ₹{c.price}
              </p>
            </div>

            {/* QTY CONTROLS */}
            <div className="flex items-center mt-2 md:mt-0">
              <button
                onClick={() => changeQty(i, -1)}
                className="
                px-3 py-1 mx-1
                bg-red-700 text-white
                rounded hover:scale-110
                transition
              "
              >
                -
              </button>

              <span className="mx-2 font-bold">
                {c.qty}
              </span>

              <button
                onClick={() => changeQty(i, 1)}
                className="
                px-3 py-1 mx-1
                bg-yellow-400 text-black
                rounded hover:scale-110
                transition
              "
              >
                +
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}