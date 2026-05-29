import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import MedicineManager from './MedicineManager'; // ✅ Ensure path is correct
import CustomerManager from './CustomerManager';

const FullDashboard = () => {
  return (
    <div className="flex h-screen w-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-800 text-white flex-shrink-0 p-4">
        <div className="text-2xl font-bold mb-8 text-center">Pharmacy Admin</div>
        <nav className="space-y-4">
          <Link to="/" className="block py-2 px-3 rounded hover:bg-blue-700">🏠 Dashboard</Link>
          <Link to="/medicines" className="block py-2 px-3 rounded hover:bg-blue-700">💊 + Medicine Manager</Link>
          <Link to="/CustomerManager" className="block py-2 px-3 rounded hover:bg-blue-700">👥 Customer Manager</Link>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 bg-gray-100 overflow-y-auto">
        <header className="bg-white shadow p-4 sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-blue-700">💊 Pharmacy Management Dashboard</h1>
        </header>

        <div className="p-6">
          <Routes>
            <Route
              path="/"
              element={
                <section>
                  {/* Dashboard Widgets */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow text-center">
                      <h3 className="text-lg font-semibold text-blue-700">New Medicines</h3>
                      <p className="text-4xl mt-2">🔢</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow text-center">
                      <h3 className="text-lg font-semibold text-blue-700">Low Stock</h3>
                      <p className="text-4xl text-red-600 mt-2">⚠️</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow text-center">
                      <h3 className="text-lg font-semibold text-blue-700">Expired Items</h3>
                      <p className="text-4xl text-yellow-500 mt-2">⏰</p>
                    </div>
                  </div>
                </section>
              }
            />
            <Route path="/medicines" element={<MedicineManager />} />
            <Route path="/CustomerManager" element={<CustomerManager />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default FullDashboard;
