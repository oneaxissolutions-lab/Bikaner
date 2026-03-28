import React, { useState } from "react";
import Topbar from "./components/Topbar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import BillPanel from "./components/BillPanel.jsx";
import BarcodeScanner from "./components/BarcodeScanner.jsx";
import PaymentPopup from "./components/PaymentPopup.jsx";
import SuccessPopup from "./components/SuccessPopup.jsx";
import Login from "./components/Login.jsx";
import productsData from "./context/products.js";

function App() {
  const savedUser = JSON.parse(localStorage.getItem("crm_user") || "null");
  const [currentUser, setCurrentUser] = useState(savedUser);

  const [products] = useState(productsData);
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showScanner, setShowScanner] = useState(false);
  const [lastScanned, setLastScanned] = useState("");
  const [showPayment, setShowPayment] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("home");

  const handleLogout = () => {
    localStorage.removeItem("crm_user");
    setCurrentUser(null);
  };

  // Agar login nahi hai toh Login screen dikhao
  if (!currentUser) {
    return <Login onLogin={(user) => setCurrentUser(user)} />;
  }

  const addToCart = (product) => {
    const exist = cart.find((c) => c.id === product.id);
    if (exist) {
      setCart(cart.map((c) => c.id === product.id ? { ...c, qty: c.qty + 1 } : c));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const handleDetected = (code) => {
    const product = products.find((p) => p.barcode === code);
    if (product) {
      addToCart(product);
      setLastScanned(product.id);
    } else alert("Product not found: " + code);
    setShowScanner(false);
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev
      .map(c => c.id === id ? { ...c, qty: Math.max(0, c.qty + delta) } : c)
      .filter(c => c.qty > 0)
    );
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const handlePaymentConfirm = (data) => {
    const order = {
      id: Date.now(),
      customer: data.name,
      mobile: data.mobile,
      paymentMethod: data.paymentMethod,
      items: [...cart],
      total: total.toFixed(2),
    };
    setOrders([...orders, order]);
    setCart([]);
    setShowPayment(false);
    setShowSuccess(true);
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-screen bg-black text-yellow-400 overflow-hidden">
      {/* Topbar */}
      <Topbar
        toggleScanner={() => setShowScanner(true)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        user={currentUser}
        onLogout={handleLogout}
      />

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">

        {/* Sidebar: desktop pe left side */}
        <div className="hidden md:flex">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        {/* Products + Bill */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">

          {/* Products grid */}
          <div className="flex-1 min-h-0 overflow-y-auto p-4 pb-64 md:pb-4">
            <ProductGrid
              products={filteredProducts}
              addToCart={addToCart}
              lastScanned={lastScanned}
            />
          </div>

          {/* Bill Panel */}
          <div className="
            w-full md:w-80
            flex-shrink-0
            overflow-y-auto
            border-t border-yellow-400 border-opacity-30
            md:border-t-0 md:border-l
            bg-black
            pb-16 md:pb-0
          ">
            <BillPanel
              cart={cart}
              updateQty={updateQty}
              total={total}
              onPay={() => setShowPayment(true)}
            />
          </div>

        </div>
      </div>

      {/* Sidebar: mobile pe fixed bottom bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-black border-t border-yellow-400 border-opacity-40">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      {/* Barcode Scanner */}
      {showScanner && (
        <BarcodeScanner
          onDetected={handleDetected}
          onClose={() => setShowScanner(false)}
        />
      )}

      {/* Payment Popup */}
      {showPayment && (
        <PaymentPopup
          total={total}
          onClose={() => setShowPayment(false)}
          onConfirm={handlePaymentConfirm}
        />
      )}

      {/* Success Popup */}
      {showSuccess && orders.length > 0 && (
        <SuccessPopup
          order={orders[orders.length - 1]}
          onClose={() => setShowSuccess(false)}
        />
      )}
    </div>
  );
}

export default App;