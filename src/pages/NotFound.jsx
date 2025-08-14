import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#FDFCFD] px-4 text-center">
      {/* Emoji / Icon */}
      <div className="text-7xl mb-4">🚫</div>

      {/* Title */}
      <h1 className="text-4xl font-bold text-gray-800 mb-2">Page Not Found</h1>

      {/* Description */}
      <p className="text-gray-600 mb-6 max-w-md">
        Oops! The page you’re looking for doesn’t exist or has been moved.
      </p>

      {/* Back Home Button */}
      <Link
        to="/"
        className="px-6 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
