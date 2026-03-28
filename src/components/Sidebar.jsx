import React from "react";

export default function Sidebar({ activeTab, setActiveTab }) {
  const buttons = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "invoices", icon: "📄", label: "Invoices" },
    { id: "customers", icon: "👤", label: "Customers" },
  ];

  return (
    <div className="
      w-full md:w-20 md:h-full
      flex flex-row md:flex-col
      justify-around md:justify-start
      items-center
      p-2 md:p-4
      bg-black
    ">
      {buttons.map(({ id, icon, label }) => (
        <button
          key={id}
          className={`
            flex flex-col items-center
            px-3 py-2 md:p-3 md:m-1
            rounded text-xs md:text-sm
            hover:bg-yellow-700 hover:text-black
            transition-colors w-full md:w-auto
            ${activeTab === id ? "bg-yellow-700 text-black" : "text-yellow-400"}
          `}
          onClick={() => setActiveTab(id)}
        >
          <span className="text-xl">{icon}</span>
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}