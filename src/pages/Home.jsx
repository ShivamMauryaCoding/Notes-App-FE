import React from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-12 bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold">
            Welcome to Notes App 📝
          </h1>
          <p className="text-lg md:text-xl">
            Organize your thoughts, tasks, and ideas in one secure place.
            Effortlessly save and manage your notes anytime, anywhere.
          </p>
          <div className="space-x-4">
            <Link
              to="/register"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
            >
              Login
            </Link>
          </div>
        </div>
        <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1828/1828817.png"
            alt="Notes App"
            className="w-64 md:w-80"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 md:px-16 py-12 bg-white">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Why Choose Notes App?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-600 mb-4">
              📱 Fully Responsive
            </h3>
            <p className="text-gray-700">
              Access your notes from any device—desktop, tablet, or mobile.
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-600 mb-4">
              🔒 Secure & Private
            </h3>
            <p className="text-gray-700">
              Your notes are safe and only accessible by you with secure login.
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-600 mb-4">
              ☁ Cloud Storage
            </h3>
            <p className="text-gray-700">
              Store your notes on the cloud and never lose your data again.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="px-6 md:px-16 py-12 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Boost Your Productivity?
        </h2>
        <p className="mb-6">
          Join thousands of users who are staying organized with Notes App.
        </p>
        <Link
          to="/register"
          className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Create Free Account
        </Link>
      </section>
    </div>
  );
}
