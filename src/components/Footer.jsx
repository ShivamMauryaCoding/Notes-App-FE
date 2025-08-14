import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#FDFCFD] border-t border-gray-200 shadow-sm mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center text-xl font-bold text-gray-800">
            📝 Notes App
          </div>

          {/* Links */}
          <div className="flex gap-6 text-gray-600 text-sm">
            <a href="#" className="hover:text-gray-800 transition">
              About
            </a>
            <a href="#" className="hover:text-gray-800 transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gray-800 transition">
              Terms
            </a>
            <a href="#" className="hover:text-gray-800 transition">
              Contact
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-4"></div>

        {/* Bottom Section */}
        <div className="text-center text-sm text-gray-500">
          © 2025 Notes App. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
