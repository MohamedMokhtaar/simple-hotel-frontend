const Booking = () => {
  return (
    <div className="text-gray-800">
      <h1 className="text-3xl font-bold mb-6">Booking Management</h1>
      <div className="bg-white p-6 rounded shadow">
        <p className="mb-4">Here you can manage hotel room bookings.</p>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Add New Booking
        </button>
        {/* Placeholder for booking list */}
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">Recent Bookings</h2>
          <div className="bg-gray-50 p-4 rounded border border-gray-200">
            No bookings available yet.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
