import React, { useState } from "react";

const USERS = [
  { username: "admin", password: "admin123", role: "Admin" },
  { username: "cashier", password: "cash123", role: "Cashier" },
];

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showForgot, setShowForgot] = useState(false);

  const handleLogin = () => {
    const user = USERS.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      if (remember) localStorage.setItem("crm_user", JSON.stringify(user));
      onLogin(user);
    } else {
      setError("Invalid username or password!");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-gray-900 border border-yellow-400 border-opacity-40 rounded-2xl p-8 shadow-2xl">

        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center text-3xl mb-3">
            🏪
          </div>
          <h1 className="text-yellow-400 text-2xl font-bold">Bikaner CRM</h1>
          <p className="text-gray-500 text-sm mt-1">Sign in to your account</p>
        </div>

        {/* Forgot Password */}
        {showForgot && (
          <div className="bg-gray-800 border border-yellow-400 border-opacity-30 rounded-xl p-4 mb-4 text-sm text-yellow-400">
            <p className="font-semibold mb-2">Demo Credentials:</p>
            <p>Admin → <span className="text-white">admin / admin123</span></p>
            <p>Cashier → <span className="text-white">cashier / cash123</span></p>
            <button
              className="mt-3 text-xs text-yellow-600 underline"
              onClick={() => setShowForgot(false)}
            >
              Close
            </button>
          </div>
        )}

        {/* Username */}
        <div className="mb-4">
          <label className="text-yellow-400 text-sm mb-1 block">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => { setUsername(e.target.value); setError(""); }}
            placeholder="Enter username"
            className="w-full bg-black border border-yellow-400 border-opacity-40 rounded-lg px-4 py-3 text-yellow-400 placeholder-yellow-900 focus:outline-none focus:border-yellow-400 transition"
          />
        </div>

        {/* Password */}
        <div className="mb-4 relative">
          <label className="text-yellow-400 text-sm mb-1 block">Password</label>
          <input
            type={showPass ? "text" : "password"}
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(""); }}
            placeholder="Enter password"
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            className="w-full bg-black border border-yellow-400 border-opacity-40 rounded-lg px-4 py-3 text-yellow-400 placeholder-yellow-900 focus:outline-none focus:border-yellow-400 transition pr-12"
          />
          <button
            className="absolute right-3 top-9 text-yellow-600 text-lg"
            onClick={() => setShowPass(!showPass)}
          >
            {showPass ? "🙈" : "👁️"}
          </button>
        </div>

        {/* Remember + Forgot */}
        <div className="flex items-center justify-between mb-5">
          <label className="flex items-center gap-2 text-sm text-yellow-400 cursor-pointer">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="accent-yellow-400"
            />
            Remember me
          </label>
          <button
            className="text-sm text-yellow-600 underline"
            onClick={() => setShowForgot(!showForgot)}
          >
            Forgot password?
          </button>
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-400 text-sm text-center mb-4">{error}</p>
        )}

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-yellow-400 text-black font-bold py-3 rounded-xl hover:bg-yellow-300 active:scale-95 transition-all text-lg"
        >
          Login
        </button>
      </div>
    </div>
  );
}