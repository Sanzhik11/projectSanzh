import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="w-full bg-gradient-to-r from-blue-100 to-green-100 py-3 px-2 sm:px-8 flex items-center justify-between shadow-md fixed top-0 left-0 z-50">
      <div className="flex items-center gap-2 sm:gap-6">
        <Link to="/" className="flex items-center gap-1 text-blue-700 font-bold text-lg hover:text-green-600 transition">
          <span className="text-xl">🏠</span> <span className="hidden sm:inline">Басты бет</span>
        </Link>
        <Link to="/addmachine" className="flex items-center gap-1 text-green-700 font-bold text-lg hover:text-blue-600 transition">
          <span className="text-xl">➕</span> <span className="hidden sm:inline">Техника қосу</span>
        </Link>
        <Link to="/myrentals" className="flex items-center gap-1 text-blue-700 font-bold text-lg hover:text-green-600 transition">
          <span className="text-xl">📄</span> <span className="hidden sm:inline">Менің жалға алғандарым</span>
        </Link>
      </div>
      <div className="flex items-center gap-4">
        {user && (
          <span className="text-green-700 font-semibold text-base hidden sm:inline">{user.email}</span>
        )}
        <button
          onClick={handleLogout}
          className="flex items-center gap-1 bg-gradient-to-r from-red-400 to-red-600 text-white px-3 py-1 rounded-xl font-bold shadow hover:scale-105 hover:from-red-500 hover:to-red-700 transition text-base"
        >
          <span className="text-xl">🚪</span> <span className="hidden sm:inline">Шығу</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
