import { createContext, useState } from "react";

export const Store = createContext();

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([
    { name: "Sweet 1", price: 100, qty: 1 },
    { name: "Sweet 2", price: 200, qty: 2 },
  ]);

  const [orders, setOrders] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);

  return (
    <Store.Provider
      value={{
        cart,
        setCart,
        orders,
        setOrders,
        showSuccess,
        setShowSuccess,
      }}
    >
      {children}
    </Store.Provider>
  );
}