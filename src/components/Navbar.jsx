import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const BaseUrl = import.meta.env.VITE_APP_BASEURL;
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem("token");
  const handleLogout = async () => {
    try {
      const res = await axios.get(`${BaseUrl}/api/user/logout`, {
        withCredentials: true,
      });
      localStorage.removeItem("token");
      navigate("/login");
      toast.success(res.data?.message || "Logout successful");
    } catch (error) {
      alert("Logout Failed");
      toast.error(error?.response?.data.message || "Logout Unsuccessful");
    }
  };

  return (
    <nav className="bg-[#FDFCFD] border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center text-2xl font-bold text-gray-800">
            📝 Notes App
          </div>

          {/* Desktop Menu */}

          {!isAuthenticated ? (
            <div className="hidden md:flex items-center gap-4">
              <Link to={"/login"}>
                <button className="px-4 py-2 text-gray-800 font-medium hover:text-gray-600 transition">
                  Login
                </button>
              </Link>

              <Link to={"/register"}>
                <button className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
                  Signup
                </button>
              </Link>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={() => navigate("/dashboard")}
                className="px-4 py-2 text-gray-800 font-medium hover:text-gray-600 transition"
              >
                Dashboard
              </button>

              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
              >
                Logout
              </button>
            </div>
          )}

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 hover:text-gray-600 focus:outline-none"
            >
              {isOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4  space-y-2">
          {isAuthenticated ? (
            <div>
              <Link to={"/dashboard"} className="">
                <button className="block w-full text-center px-4 py-2 text-gray-800 font-medium  hover:bg-gray-100 rounded-md">
                  Dashboard
                </button>
              </Link>

              <button
                onClick={handleLogout}
                className="block w-full mt-2 text-center px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <div>
              <Link to={"/login"} className="">
                <button className="block w-full text-center px-4 py-2 text-gray-800 font-medium  hover:bg-gray-100 rounded-md">
                  Login
                </button>
              </Link>
              <Link to={"/register"} className="mt-2 block">
                <button className="block w-full text-center px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
                  Signup
                </button>
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
