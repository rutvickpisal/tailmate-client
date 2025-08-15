import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const Navbar = ({ showLogout, setShowLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    setShowLogout(false);
    logout();
    localStorage.removeItem("isUserLogged");
    navigate("/");
  };
  return (
    <>
      <nav
        className={`bg-white shadow-lg fixed top-0 left-0 w-full z-50 transition-all duration-100 ${
          showLogout ? "filter blur-sm pointer-events-none select-none" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo or Brand */}
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-blue-600 tracking-tight">
                TailMate
              </span>
            </div>
            {/* Main Nav */}
            <div className="hidden md:flex space-x-8">
              <a
                href="/home"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Home
              </a>
              <a
                href="/about"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                About Us
              </a>
              <a
                href="/contact"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Contact Us
              </a>
            </div>
            {/* Profile, Logout & Hamburger */}
            <div className="flex items-center">
              <div className="hidden md:flex items-center space-x-2">
                <img
                  src={`https://ui-avatars.com/api/?name=${user}&background=0D8ABC&color=fff`}
                  alt="Profile"
                  className="w-8 h-8 rounded-full border-2 border-blue-500"
                />
                <span className="font-semibold text-gray-700">{user}</span>
                <button
                  className="ml-3 px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded transition font-medium"
                  onClick={() => setShowLogout(true)}
                >
                  Logout
                </button>
              </div>
              {/* Hamburger */}
              <button
                className="ml-4 md:hidden flex items-center focus:outline-none"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Open Menu"
              >
                <svg
                  className="w-7 h-7 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 8h16M4 16h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <div className="px-4 pt-4 pb-2 space-y-2">
              <a
                href="/home"
                className="block text-gray-700 hover:text-blue-600 font-medium transition"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </a>
              <a
                href="/about"
                className="block text-gray-700 hover:text-blue-600 font-medium transition"
                onClick={() => setMenuOpen(false)}
              >
                About Us
              </a>
              <a
                href="/contact"
                className="block text-gray-700 hover:text-blue-600 font-medium transition"
                onClick={() => setMenuOpen(false)}
              >
                Contact Us
              </a>
              <div className="flex items-center space-x-2 mt-3 border-t pt-3">
                <img
                  src="https://ui-avatars.com/api/?name=Rutvick&background=0D8ABC&color=fff"
                  alt="Profile"
                  className="w-8 h-8 rounded-full border-2 border-blue-500"
                />
                <span className="font-semibold text-gray-700">Rutvick</span>
                <button
                  className="ml-2 px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded transition font-medium"
                  onClick={() => {
                    setMenuOpen(false);
                    setShowLogout(true);
                  }}
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
      {/* Logout Popup */}
      {showLogout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-sm relative">
            {/* Close Icon */}
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-2xl font-bold focus:outline-none"
              onClick={() => setShowLogout(false)}
              aria-label="Close"
            >
              &times;
            </button>
            <div className="flex flex-col items-center">
              <img
                src={`https://ui-avatars.com/api/?name=${user}&background=0D8ABC&color=fff`}
                alt="Profile"
                className="w-14 h-14 rounded-full border-2 border-blue-500 mb-4"
              />
              <h2 className="text-xl font-semibold text-gray-800 mb-2 text-center">
                {`We'd be sad to see you go, ${user}`}
              </h2>
              <p className="text-gray-500 mb-6 text-center">
                Are you sure you want to logout?
              </p>
              <div className="flex space-x-4">
                <button
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
                  onClick={handleLogout}
                >
                  Yes
                </button>
                <button
                  className="px-5 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-semibold transition"
                  onClick={() => setShowLogout(false)}
                >
                  No
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
