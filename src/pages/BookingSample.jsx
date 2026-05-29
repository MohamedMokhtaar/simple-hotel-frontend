import React, { useState } from 'react';

 function BookingSample() {
  const [form, setForm] = useState({
    checkInDate: '',
    checkOutDate: '',
    numOfAdults: 1,
    numOfChildren: 0,
    roomId: '',
    userId: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Booking Data:', form);
    alert('Booking submitted successfully (sample only).');
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-2xl">
      <h2 className="text-2xl font-semibold mb-4 text-center">Sample Booking Form</h2>
      <form onSubmit={handleSubmit} className="grid gap-4">
        <div>
          <label className="block mb-1 font-medium">Check-in Date</label>
          <input
            type="date"
            name="checkInDate"
            value={form.checkInDate}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Check-out Date</label>
          <input
            type="date"
            name="checkOutDate"
            value={form.checkOutDate}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block mb-1 font-medium">Adults</label>
            <input
              type="number"
              name="numOfAdults"
              value={form.numOfAdults}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              min="1"
              required
            />
          </div>
          <div className="flex-1">
            <label className="block mb-1 font-medium">Children</label>
            <input
              type="number"
              name="numOfChildren"
              value={form.numOfChildren}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              min="0"
            />
          </div>
        </div>

        <div>
          <label className="block mb-1 font-medium">Room ID</label>
          <input
            type="text"
            name="roomId"
            value={form.roomId}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">User ID</label>
          <input
            type="text"
            name="userId"
            value={form.userId}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Submit Booking
        </button>
      </form>
    </div>
  );
} export default BookingSample
