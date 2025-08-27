import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", { username, password });
      alert("Registered successfully! Please login.");
      navigate("/");
    } catch {
      alert("User already exists");
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-700 via-pink-600 to-indigo-500 overflow-hidden">
      
      {/* Animated background shapes */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute bg-pink-400 opacity-20 w-96 h-96 rounded-full -top-32 -left-32 animate-pulseSlow"></div>
        <div className="absolute bg-blue-400 opacity-20 w-72 h-72 rounded-full -bottom-32 -right-24 animate-pulseSlow"></div>
      </div>

      <form
        onSubmit={handleRegister}
        className="relative z-10 bg-white/20 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-96 border border-white/30"
      >
        <h2 className="text-3xl font-extrabold text-center text-white drop-shadow-lg mb-8">
          Join Us ✨
        </h2>

        {/* Floating input for username */}
        <div className="relative mb-6">
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder=" "
            className="peer w-full p-4 border border-gray-300 rounded-xl bg-white/60 focus:bg-white/80 outline-none focus:ring-2 focus:ring-pink-400 transition"
          />
          <label
            htmlFor="username"
            className="absolute left-4 top-4 text-gray-500 text-sm peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-white peer-focus:text-xs transition-all"
          >
            Username
          </label>
        </div>

        {/* Floating input for password */}
        <div className="relative mb-6">
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder=" "
            className="peer w-full p-4 border border-gray-300 rounded-xl bg-white/60 focus:bg-white/80 outline-none focus:ring-2 focus:ring-pink-400 transition"
          />
          <label
            htmlFor="password"
            className="absolute left-4 top-4 text-gray-500 text-sm peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-white peer-focus:text-xs transition-all"
          >
            Password
          </label>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-bold shadow-lg hover:scale-105 hover:shadow-pink-400 transition-transform duration-300"
        >
          Register
        </button>

        <p className="mt-6 text-center text-gray-200">
          Already have an account?{" "}
          <Link to="/" className="text-pink-300 font-medium hover:underline">
            Login
          </Link>
        </p>
      </form>

      {/* Tailwind custom animation */}
      <style>{`
        @keyframes pulseSlow {
          0%, 100% { transform: scale(1) translate(0,0); opacity: 0.2; }
          50% { transform: scale(1.2) translate(20px, -20px); opacity: 0.3; }
        }
        .animate-pulseSlow { animation: pulseSlow 8s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
