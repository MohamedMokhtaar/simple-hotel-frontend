// import React, { useState, useEffect } from 'react';

// const BookingForm = () => {
//   const [booking, setBooking] = useState({
//     checkInDate: '',
//     checkOutDate: '',
//     numOfChildren: 0,
//     numOfAdults: 0,
//     customer: { id: '' },
//     room: { id: '' }
//   });

//   const [customers, setCustomers] = useState([]);
//   const [rooms, setRooms] = useState([]);

//   const totalGuests =
//     parseInt(booking.numOfChildren || 0) + parseInt(booking.numOfAdults || 0);

//   useEffect(() => {
//     fetch('http://localhost:9090/api/customers')
//       .then(res => res.json())
//       .then(setCustomers)
//       .catch(console.error);

//     fetch('http://localhost:9090/api/rooms')
//       .then(res => res.json())
//       .then(setRooms)
//       .catch(console.error);
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name === 'customer') {
//       setBooking(prev => ({ ...prev, customer: { id: value } }));
//     } else if (name === 'room') {
//       setBooking(prev => ({ ...prev, room: { id: value } }));
//     } else {
//       setBooking(prev => ({ ...prev, [name]: value }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const payload = {
//       ...booking,
//       numOfGuests: totalGuests
//     };

//    const res = await fetch('http://localhost:9090/api/rooms/all');
// const data = await res.json();

// if (Array.isArray(data)) {
//   setRooms(data);
// } else {
//   console.error("API returned non-array:", data);
// }

//     if (res.ok) {
//       alert('✅ Booking created successfully!');
//       setBooking({
//         checkInDate: '',
//         checkOutDate: '',
//         numOfChildren: 0,
//         numOfAdults: 0,
//         customer: { id: '' },
//         room: { id: '' }
//       });
//     } else {
//       alert('❌ Failed to create booking.');
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-start justify-center py-10 px-4 sm:px-8">
//       <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-8">
//         <h2 className="text-4xl font-bold text-center text-blue-700 mb-8">Hotel Booking Form</h2>

//         {/* 🖼️ Room Gallery */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
//           {/* {[1, 2, 3].map(i => (
//             <img
//               key={i}
//               src={`https://source.unsplash.com/400x250/?hotel-room,${i}`}
//               alt={`Room ${i}`}
//               className="rounded-xl shadow hover:scale-105 transition-transform duration-300"
//             />
//           ))} */}
//         </div>

//         {/* Guest Summary */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
//           <div className="p-4 rounded-xl border bg-blue-50">
//             <div className="text-blue-700 text-sm font-medium">Adults</div>
//             <div className="text-2xl font-bold text-blue-900">{booking.numOfAdults}</div>
//           </div>
//           <div className="p-4 rounded-xl border bg-green-50">
//             <div className="text-green-700 text-sm font-medium">Children</div>
//             <div className="text-2xl font-bold text-green-900">{booking.numOfChildren}</div>
//           </div>
//           <div className="p-4 rounded-xl border bg-purple-50">
//             <div className="text-purple-700 text-sm font-medium">Total Guests</div>
//             <div className="text-2xl font-bold text-purple-900">{totalGuests}</div>
//           </div>
//         </div>

//         {/* Booking Form */}
//         <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//           <div>
//             <label className="block mb-1 text-gray-700 font-medium">Check-In Date</label>
//             <input
//               type="date"
//               name="checkInDate"
//               value={booking.checkInDate}
//               onChange={handleChange}
//               required
//               className="w-full border p-2 rounded focus:ring focus:ring-blue-300"
//             />
//           </div>

//           <div>
//             <label className="block mb-1 text-gray-700 font-medium">Check-Out Date</label>
//             <input
//               type="date"
//               name="checkOutDate"
//               value={booking.checkOutDate}
//               onChange={handleChange}
//               required
//               className="w-full border p-2 rounded focus:ring focus:ring-blue-300"
//             />
//           </div>

//           <div>
//             <label className="block mb-1 text-gray-700 font-medium">Number of Adults</label>
//             <input
//               type="number"
//               name="numOfAdults"
//               value={booking.numOfAdults}
//               onChange={handleChange}
//               min="0"
//               required
//               placeholder="e.g. 2"
//               className="w-full border p-2 rounded focus:ring focus:ring-blue-300"
//             />
//           </div>

//           <div>
//             <label className="block mb-1 text-gray-700 font-medium">Number of Children</label>
//             <input
//               type="number"
//               name="numOfChildren"
//               value={booking.numOfChildren}
//               onChange={handleChange}
//               min="0"
//               required
//               placeholder="e.g. 1"
//               className="w-full border p-2 rounded focus:ring focus:ring-blue-300"
//             />
//           </div>

//           <div>
//             <label className="block mb-1 text-gray-700 font-medium">Select Customer</label>
//             <select
//               name="customer"
//               value={booking.customer.id}
//               onChange={handleChange}
//               required
//               className="w-full border p-2 rounded bg-white focus:ring focus:ring-blue-300"
//             >
//               <option value="">Choose Customer</option>
//               {customers.map((cus) => (
//                 <option key={cus.id} value={cus.id}>{cus.name}</option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="block mb-1 text-gray-700 font-medium">Select Room</label>
//             <select
//               name="room"
//               value={booking.room.id}
//               onChange={handleChange}
//               required
//               className="w-full border p-2 rounded bg-white focus:ring focus:ring-blue-300"
//             >
//               <option value="">Choose Room</option>
//               {rooms.map((rm) => (
//                 <option key={rm.id} value={rm.id}>Room {rm.roomNo}</option>
//               ))}
//             </select>
//           </div>

//           <div className="col-span-1 sm:col-span-2">
//             <button
//               type="submit"
//               className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded font-bold transition duration-300"
//             >
//               Book Now
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default BookingForm;

import React, { useState, useEffect } from 'react';

const BookingForm = () => {
  const [booking, setBooking] = useState({
    checkInDate: '',
    checkOutDate: '',
    numOfChildren: 0,
    numOfAdults: 0,
    numOfGuests: 0,
    customer: { cus_no: '' },
    selectRoom: '' // 👈 now using selectRoom
  });

  const [customers, setCustomers] = useState([]);
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetch('http://localhost:9090/api/customers')
      .then(res => res.json())
      .then(setCustomers)
      .catch(console.error);

    fetch('http://localhost:9090/api/rooms/available')
      .then(res => res.json())
      .then(setRooms)
      .catch(console.error);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'customer') {
      setBooking(prev => ({ ...prev, customer: { cus_no: parseInt(value) } }));
    } else if (name === 'selectRoom') {
      setBooking(prev => ({ ...prev, selectRoom: parseInt(value) }));
    } else {
      setBooking(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const numOfAdults = parseInt(booking.numOfAdults) || 0;
    const numOfChildren = parseInt(booking.numOfChildren) || 0;
    const numOfGuests = numOfAdults + numOfChildren;

    const payload = {
      ...booking,
      numOfAdults,
      numOfChildren,
      numOfGuests
    };

    try {
      const response = await fetch('http://localhost:9090/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error('Booking failed');

      alert('✅ Booking created successfully!');
      setBooking({
        checkInDate: '',
        checkOutDate: '',
        numOfChildren: 0,
        numOfAdults: 0,
        numOfGuests: 0,
        customer: { cus_no: '' },
        selectRoom: ''
      });
    } catch (err) {
      alert('❌ Failed to create booking.');
      console.error(err);
    }
  };

  const totalGuests = (parseInt(booking.numOfAdults) || 0) + (parseInt(booking.numOfChildren) || 0);

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center py-10 px-4 sm:px-8">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-4xl font-bold text-center text-blue-700 mb-8">Hotel Booking Form</h2>

        {/* Guest Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-xl border bg-blue-50">
            <div className="text-blue-700 text-sm font-medium">Adults</div>
            <div className="text-2xl font-bold text-blue-900">{booking.numOfAdults}</div>
          </div>
          <div className="p-4 rounded-xl border bg-green-50">
            <div className="text-green-700 text-sm font-medium">Children</div>
            <div className="text-2xl font-bold text-green-900">{booking.numOfChildren}</div>
          </div>
          <div className="p-4 rounded-xl border bg-purple-50">
            <div className="text-purple-700 text-sm font-medium">Total Guests</div>
            <div className="text-2xl font-bold text-purple-900">{totalGuests}</div>
          </div>
        </div>

        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 text-gray-700 font-medium">Check-In Date</label>
            <input
              type="date"
              name="checkInDate"
              value={booking.checkInDate}
              onChange={handleChange}
              required
              className="w-full border p-2 rounded focus:ring focus:ring-blue-300"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-700 font-medium">Check-Out Date</label>
            <input
              type="date"
              name="checkOutDate"
              value={booking.checkOutDate}
              onChange={handleChange}
              required
              className="w-full border p-2 rounded focus:ring focus:ring-blue-300"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-700 font-medium">Number of Adults</label>
            <input
              type="number"
              name="numOfAdults"
              value={booking.numOfAdults}
              onChange={handleChange}
              min="0"
              required
              className="w-full border p-2 rounded focus:ring focus:ring-blue-300"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-700 font-medium">Number of Children</label>
            <input
              type="number"
              name="numOfChildren"
              value={booking.numOfChildren}
              onChange={handleChange}
              min="0"
              required
              className="w-full border p-2 rounded focus:ring focus:ring-blue-300"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-700 font-medium">Select Customer</label>
            <select
              name="customer"
              value={booking.customer.cus_no}
              onChange={handleChange}
              required
              className="w-full border p-2 rounded bg-white focus:ring focus:ring-blue-300"
            >
              <option value="">Choose Customer</option>
              {customers.map(cus => (
                <option key={cus.cus_no} value={cus.cus_no}>{cus.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-1 text-gray-700 font-medium">Select Room</label>
            <select
              name="selectRoom"
              value={booking.selectRoom}
              onChange={handleChange}
              required
              className="w-full border p-2 rounded bg-white focus:ring focus:ring-blue-300"
            >
              <option value="">ChooseRoom</option>
              {rooms.map(rm => (
                <option key={rm.rm_no} value={rm.rm_no}>Room {rm.rm_name}</option>
              ))}
            </select>
          </div>

          <div className="col-span-1 sm:col-span-2">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded font-bold transition duration-300"
            >
              Book Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
