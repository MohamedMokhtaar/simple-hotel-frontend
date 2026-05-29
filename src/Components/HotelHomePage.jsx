import React from 'react';

function HotelHomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-blue-800 text-white py-20 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to Skyline Hotel Management System</h1>
        <p className="text-lg">Effortlessly manage bookings, rooms, and guest services with a modern and intuitive interface.</p>
        <button className="mt-6 bg-white text-blue-800 px-6 py-2 font-semibold rounded hover:bg-gray-100">Get Started</button>
      </div>

      {/* Features Section */}
      <div className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Our Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-100 p-6 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold mb-2">Room Management</h3>
            <p>Track room availability, status, and housekeeping updates with ease.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold mb-2">Booking System</h3>
            <p>Handle guest bookings efficiently with real-time updates and confirmation codes.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold mb-2">User & Staff Management</h3>
            <p>Manage users, staff access levels, and secure authentication controls.</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-blue-800 text-white text-center py-6 mt-10">
        <p>&copy; 2025 Skyline Hotel Management System. All rights reserved.</p>
      </footer>
    </div>
  );
} export default  HotelHomePage
