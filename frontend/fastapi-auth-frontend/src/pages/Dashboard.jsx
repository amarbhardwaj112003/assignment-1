import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { FaHome, FaUser, FaCog, FaSignOutAlt, FaChartLine, FaBell } from "react-icons/fa";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [active, setActive] = useState("Home");
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/auth/me")
      .then((res) => setUser(res.data))
      .catch(() => {
        localStorage.removeItem("token");
        navigate("/");
      });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const navItems = [
    { name: "Home", icon: <FaHome /> },
    { name: "Profile", icon: <FaUser /> },
    { name: "Analytics", icon: <FaChartLine /> },
    { name: "Notifications", icon: <FaBell /> },
    { name: "Settings", icon: <FaCog /> },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-24 bg-gradient-to-b from-indigo-600 via-purple-600 to-pink-600 text-white flex flex-col items-center py-6 space-y-6 shadow-2xl relative">
        {navItems.map((item) => (
          <div
            key={item.name}
            className={`group flex flex-col items-center cursor-pointer transition-all duration-300 ${
              active === item.name ? "scale-110" : ""
            }`}
            onClick={() => setActive(item.name)}
          >
            <div className="text-2xl group-hover:text-yellow-300 transition duration-300">{item.icon}</div>
            <span className="absolute left-28 px-2 py-1 rounded bg-black/70 text-white text-sm opacity-0 group-hover:opacity-100 transition">
              {item.name}
            </span>
          </div>
        ))}

        {/* Logout */}
        <div
          className="mt-auto text-2xl hover:text-red-400 cursor-pointer transition duration-300"
          onClick={handleLogout}
        >
          <FaSignOutAlt title="Logout" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 bg-gray-50 relative overflow-hidden">
        {/* Background gradient shapes */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-pink-400 rounded-full opacity-20 animate-pulseSlow"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-400 rounded-full opacity-20 animate-pulseSlow"></div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          {/* User Name Plate */}
          {user && (
            <div className="flex items-center space-x-4 bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-2xl shadow-xl text-white">
              <div className="w-12 h-12 rounded-full bg-white/30 flex items-center justify-center text-2xl font-bold">
                {user.username[0].toUpperCase()}
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg">{user.username}</span>
                <span className="text-sm opacity-80">Active User</span>
              </div>
            </div>
          )}

          {/* Dashboard Card */}
          <div className="bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl">
            <h2 className="text-3xl font-extrabold mb-6 text-gray-800">Dashboard</h2>
            {user ? (
              <p className="text-gray-700 text-lg">
                Welcome back, <span className="font-semibold">{user.username}</span> 🎉
              </p>
            ) : (
              <p className="text-gray-500">Loading...</p>
            )}
          </div>
        </div>
      </main>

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
