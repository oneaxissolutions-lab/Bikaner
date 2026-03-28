import React from "react";
import logo from "../assets/logo.png";

export default function Topbar({ toggleScanner, searchTerm, setSearchTerm, user, onLogout }) {
  return (
    <div
      className="
      bg-black border-b-2 border-yellow-400
      flex items-center justify-between
      px-4 py-2 h-[60px]
      max-[768px]:flex-col max-[768px]:h-auto max-[768px]:gap-2
      max-[480px]:flex-row max-[480px]:justify-between max-[480px]:items-center
    "
    >
      <img src={logo} alt="logo" className="h-10 object-contain" />

      <div className="flex items-center gap-2 max-[480px]:w-full">
        <input
          type="text"
          placeholder="Search product..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="
          px-3 py-1 rounded-full
          border border-yellow-400
          bg-[#111] text-white
          outline-none
          w-[200px] max-[480px]:w-[65%] text-base
        "
        />

        <button
          onClick={toggleScanner}
          className="
          bg-yellow-400 text-black font-bold
          px-4 py-2 rounded-full
          hover:bg-red-700 hover:text-white
          transition
          max-[480px]:hidden
        "
        >
          Scan by Barcode
        </button>
      </div>

      {/* User info + Logout */}
      <div className="flex items-center gap-2 max-[480px]:flex-shrink-0">
        {/* Mobile pe scan button yahan */}
        <button
          onClick={toggleScanner}
          className="
          hidden max-[480px]:block
          bg-yellow-400 text-black font-bold
          px-3 py-1 rounded-full text-xs
          hover:bg-red-700 hover:text-white
          transition
        "
        >
          📷 Scan
        </button>

        <span className="text-xs text-yellow-400 hidden sm:block whitespace-nowrap">
          👤 {user?.username} ({user?.role})
        </span>

        <button
          onClick={onLogout}
          className="
          text-xs bg-red-700 text-white
          px-3 py-1 rounded-full
          hover:bg-red-500
          active:scale-95
          transition-all
          whitespace-nowrap
        "
        >
          Logout
        </button>
      </div>
    </div>
  );
}