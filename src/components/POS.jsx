import { useState, useContext } from "react";
import PaymentPopup from "./PaymentPopup";
import SuccessPopup from "./SuccessPopup";
import { Store } from "../context/StoreContext";

export default function POS() {
  const { cart, setCart, orders, setOrders, showSuccess, setShowSuccess } =
    useContext(Store);

  const [showPayment, setShowPayment] = useState(false);

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  function handlePaymentConfirm(data) {
    const order = {
      id: Date.now(),
      customer: data.name,
      mobile: data.mobile,
      paymentMethod: data.paymentMethod,
      items: [...cart],
      total: total,
    };

    setOrders([...orders, order]);
    setCart([]);
    setShowPayment(false);
    setShowSuccess(true);

    const audio = new Audio("/sound.mp3");
    audio.play();
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>POS System</h1>

      <h3>Total: ₹{total}</h3>

      <button
        onClick={() => setShowPayment(true)}
        style={{
          padding: "10px 20px",
          background: "green",
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
      >
        Pay Now
      </button>

      {/* PAYMENT POPUP */}
      {showPayment && (
        <PaymentPopup
          total={total}
          onClose={() => setShowPayment(false)}
          onConfirm={handlePaymentConfirm}
        />
      )}

      {/* SUCCESS */}
      {showSuccess && (
        <SuccessPopup onClose={() => setShowSuccess(false)} />
      )}
    </div>
  );
}