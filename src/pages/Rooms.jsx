const Rooms = () => {
  return (
    <div className="text-bule -800">
      <h1 className="text-3xl font-bold mb-6">Room Management</h1>
      <div className="bg-green-800 p-6 rounded shadow">
        <p className="mb-4">Manage hotel room types, availability, and pricing here.</p>
        <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Add New Room
        </button>
        {/* Room list placeholder */}
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">Room List</h2>
          <div className="bg-gray-50 p-4 rounded border border-gray-200">
            No rooms registered yet.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rooms;
