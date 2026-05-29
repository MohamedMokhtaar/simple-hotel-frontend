import React from 'react';
import MedicineManager from './MedicineManager';

const Dashboards = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-700 text-white p-4 shadow-md">
        <h1 className="text-3xl font-bold text-center">💊 Pharmacy Management Dashboard</h1>
      </header>

      <nav className="bg-white shadow-md mt-2 px-4 py-3 flex justify-between items-center">
        <div className="text-xl font-semibold">Welcome Admin</div>
        <button className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
      </nav>

      <main className="p-6">
        {/* Dashboard Widgets */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded shadow text-center">
            <h3 className="text-lg font-semibold text-blue-700">Total Medicines</h3>
            <p className="text-3xl font-bold text-gray-800">🔢</p>
          </div>
          <div className="bg-white p-4 rounded shadow text-center">
            <h3 className="text-lg font-semibold text-blue-700">Low Stock</h3>
            <p className="text-3xl font-bold text-red-600">⚠️</p>
          </div>
          <div className="bg-white p-4 rounded shadow text-center">
            <h3 className="text-lg font-semibold text-blue-700">Expired Items</h3>
            <p className="text-3xl font-bold text-yellow-500">⏰</p>
          </div>
        </section>

        {/* Main Management Section */}
        <section className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Manage Medicines</h2>
          <MedicineManager />
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
