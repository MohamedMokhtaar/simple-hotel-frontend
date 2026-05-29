// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// function HotelDashboard() {
//   const [totalRooms, setTotalRooms] = useState(0);
//   const [bookedRooms, setBookedRooms] = useState(0);
//   const [availableRooms, setAvailableRooms] = useState(0);
//   const [showCustomerForm, setShowCustomerForm] = useState(false);

//   useEffect(() => {
//     fetchRoomStats();
//   }, []);

//   const fetchRoomStats = async () => {
//     try {
//       const total = await axios.get('http://localhost:9090/api/rooms/count');
//       const booked = await axios.get('http://localhost:9090/api/rooms/booked/count');
//       const available = await axios.get('http://localhost:9090/api/rooms/available/count');

//       setTotalRooms(total.data);
//       setBookedRooms(booked.data);
//       setAvailableRooms(available.data);
//     } catch (err) {
//       console.error(' Failed to fetch room stats:', err);
//     }
//   };

//   const CustomerForm = () => {
//     const [form, setForm] = useState({
//       name: '',
//       tell: '',
//       sex: '',
//       passport: ''
//     });

//     const [customers, setCustomers] = useState([]);

//     const fetchCustomers = async () => {
//       try {
//         const res = await fetch("http://localhost:9090/api/customers");
//         if (!res.ok) throw new Error("Failed to fetch customers");
//         const data = await res.json();
//         setCustomers(data);
//       } catch (err) {
//         console.error("Error loading customers:", err.message);
//       }
//     };

//     useEffect(() => {
//       fetchCustomers();
//     }, []);

//     const handleChange = (e) => {
//       setForm({ ...form, [e.target.name]: e.target.value });
//     };

//     const handleSubmit = async (e) => {
//       e.preventDefault();
//       try {
//         const response = await fetch("http://localhost:9090/api/customers", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(form),
//         });

//         if (!response.ok) throw new Error("Failed to add customer");

//         await response.json();
//         alert("Customer added successfully!");
//         setForm({ name: '', tell: '', sex: '', passport: '' });
//         fetchCustomers();
//       } catch (error) {
//         console.error("ERROR:", error.message);
//       }
//     };

//     return (
//       <form onSubmit={handleSubmit} className="mb-6 bg-white p-6 rounded shadow-md">
//         <h3 className="text-2xl font-semibold mb-4 text-blue-700">Add New Customer</h3>
//         <div className="grid grid-cols-2 gap-4">
//           <input
//             type="text"
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             placeholder="Name"
//             className="border p-2 rounded"
//             required
//           />
//           <input
//             type="text"
//             name="tell"
//             value={form.tell}
//             onChange={handleChange}
//             placeholder="Telephone"
//             className="border p-2 rounded"
//             required
//           />
//           <select
//             name="sex"
//             value={form.sex}
//             onChange={handleChange}
//             className="border p-2 rounded"
//             required
//           >
//             <option value="">Select Gender</option>
//             <option value="Male">Male</option>
//             <option value="Female">Female</option>
//           </select>
//           <input
//             type="text"
//             name="passport"
//             value={form.passport}
//             onChange={handleChange}
//             placeholder="Passport"
//             className="border p-2 rounded"
//             required
//           />
//         </div>
//         <button
//           type="submit"
//           className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//         >
//           Add Customer
//         </button>
//       </form>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <h1 className="text-3xl font-bold text-center mb-8">Hotel Management Dashboard</h1>

//       {/* Room Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="bg-blue-600 p-6 rounded-2xl shadow-md text-white">
//           <h2 className="text-xl font-semibold mb-2">Total Rooms</h2>
//           <p className="text-3xl font-bold">{totalRooms}</p>
//         </div>
//         <div className="bg-rose-900 p-6 rounded-2xl shadow-md text-white">
//           <h2 className="text-xl font-semibold mb-2">Booked Rooms</h2>
//           <p className="text-3xl font-bold">{bookedRooms}</p>
//         </div>
//         <div className="bg-green-700 p-6 rounded-2xl shadow-md text-white">
//           <h2 className="text-xl font-semibold mb-2">Available Rooms</h2>
//           <p className="text-3xl font-bold">{availableRooms}</p>
//         </div>
//       </div>

//       {/* Layout: Bookings + Actions (or Form) */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
//         {/* Recent Bookings */}
//         <div className="bg-white p-6 rounded-2xl shadow-md">
//           <h2 className="text-xl font-semibold mb-4">Recent Bookings</h2>
//           <ul className="space-y-3">
//             <li className="border-b pb-2">John Doe - Room 101 - 2 Adults</li>
//             <li className="border-b pb-2">Jane Smith - Room 203 - 1 Adult, 1 Child</li>
//             <li className="border-b pb-2">Ali Hussein - Room 110 - 3 Adults</li>
//           </ul>
//         </div>

//         {/* Either Show Buttons or Form */}
//         <div className="bg-white p-6 rounded-2xl shadow-md">
//           {!showCustomerForm ? (
//             <>
//               <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
//               <div className="flex flex-col space-y-3">
//                 <button
//                   className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
//                   onClick={() => setShowCustomerForm(true)}
//                 >
//                   Add New User
//                 </button>
//                 <button className="bg-green-600 text-white py-2 rounded hover:bg-green-700">
//                   Add New Room
//                 </button>
//                 <button className="bg-red-600 text-white py-2 rounded hover:bg-red-700">
//                   Manage Users
//                 </button>
//               </div>
//             </>
//           ) : (
//             <>
//               <button
//                 onClick={() => setShowCustomerForm(false)}
//                 className="mb-4 px-3 py-1 bg-gray-300 hover:bg-gray-400 rounded text-sm"
//               >
//                 ← Back to Actions
//               </button>
//               <CustomerForm />
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default HotelDashboard;

import React, { useEffect, useState } from 'react';
import axios from 'axios';

function HotelDashboard() {
  const [totalRooms, setTotalRooms] = useState(0);
  const [bookedRooms, setBookedRooms] = useState(0);
  const [availableRooms, setAvailableRooms] = useState(0);
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);

  useEffect(() => {
    fetchRoomStats();
  }, []);

  const fetchRoomStats = async () => {
    try {
      const total = await axios.get('http://localhost:9090/api/rooms/count');
      const booked = await axios.get('http://localhost:9090/api/rooms/booked/count');
      const available = await axios.get('http://localhost:9090/api/rooms/available/count');

      setTotalRooms(total.data);
      setBookedRooms(booked.data);
      setAvailableRooms(available.data);
    } catch (err) {
      console.error('Failed to fetch room stats:', err);
    }
  };

  const CustomerForm = () => {
    const [form, setForm] = useState({ name: '', tell: '', sex: '', passport: '' });

    const handleChange = (e) => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const response = await fetch("http://localhost:9090/api/customers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });

        if (!response.ok) throw new Error("Failed to add customer");

        alert("Customer added successfully!");
        setForm({ name: '', tell: '', sex: '', passport: '' });
      } catch (error) {
        console.error("ERROR:", error.message);
      }
    };

    return (
      <form onSubmit={handleSubmit} className="mb-6 bg-white p-6 rounded shadow-md">
        <h3 className="text-2xl font-semibold mb-4 text-blue-700">Add New Customer</h3>
        <div className="grid grid-cols-2 gap-4">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="border p-2 rounded" required />
          <input name="tell" value={form.tell} onChange={handleChange} placeholder="Telephone" className="border p-2 rounded" required />
          <select name="sex" value={form.sex} onChange={handleChange} className="border p-2 rounded" required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <input name="passport" value={form.passport} onChange={handleChange} placeholder="Passport" className="border p-2 rounded" required />
        </div>
        <button type="submit" className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Add Customer
        </button>
      </form>
    );
  };

  const BookingForm = () => {
    const [form, setForm] = useState({ cus_no: '', rm_no: '', start_date: '', end_date: '' });
    const [customers, setCustomers] = useState([]);
    const [rooms, setRooms] = useState([]);

    useEffect(() => {
      loadCustomers();
      loadAvailableRooms();
    }, []);

    const loadCustomers = async () => {
      try {
        const res = await axios.get("http://localhost:9090/api/customers");
        setCustomers(res.data);
      } catch (err) {
        console.error("Failed to fetch customers:", err);
      }
    };

    const loadAvailableRooms = async () => {
      try {
        const res = await axios.get("http://localhost:9090/api/rooms/available");
        setRooms(res.data);
      } catch (err) {
        console.error("Failed to fetch available rooms:", err);
      }
    };

    const handleChange = (e) => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const response = await fetch("http://localhost:9090/api/bookings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });

        if (!response.ok) throw new Error("Booking failed");

        alert("Booking successful");
        setForm({ cus_no: '', rm_no: '', start_date: '', end_date: '' });
        fetchRoomStats(); // 🔁 REFRESH STATS AFTER BOOKING
        loadAvailableRooms(); // 🔁 REFRESH ROOMS AFTER BOOKING
      } catch (error) {
        console.error("Booking error:", error.message);
      }
    };

    return (
      <form onSubmit={handleSubmit} className="mb-6 bg-white p-6 rounded shadow-md">
        <h3 className="text-2xl font-semibold mb-4 text-green-700">Add New Booking</h3>
        <div className="grid grid-cols-2 gap-4">
          <select name="cus_no" value={form.cus_no} onChange={handleChange} className="border p-2 rounded" required>
            <option value="">Select Customer</option>
            {customers.map(c => (
              <option key={c.cus_no} value={c.cus_no}>{c.name}</option>
            ))}
          </select>
          <select name="rm_no" value={form.rm_no} onChange={handleChange} className="border p-2 rounded" required>
            <option value="">Select Room</option>
            {rooms.map(r => (
              <option key={r.rm_no} value={r.rm_no}>{r.rm_name}</option>
            ))}
          </select>
          <input type="date" name="start_date" value={form.start_date} onChange={handleChange} className="border p-2 rounded" required />
          <input type="date" name="end_date" value={form.end_date} onChange={handleChange} className="border p-2 rounded" required />
        </div>
        <button type="submit" className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
          Confirm Booking
        </button>
      </form>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Hotel Management Dashboard</h1>

      {/* Room Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-600 p-6 rounded-2xl shadow-md text-white">
          <h2 className="text-xl font-semibold mb-2">Total Rooms</h2>
          <p className="text-3xl font-bold">{totalRooms}</p>
        </div>
        <div className="bg-rose-900 p-6 rounded-2xl shadow-md text-white">
          <h2 className="text-xl font-semibold mb-2">Booked Rooms</h2>
          <p className="text-3xl font-bold">{bookedRooms}</p>
        </div>
        <div className="bg-green-700 p-6 rounded-2xl shadow-md text-white">
          <h2 className="text-xl font-semibold mb-2">Available Rooms</h2>
          <p className="text-3xl font-bold">{availableRooms}</p>
        </div>
      </div>

      {/* Actions and Forms */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold mb-4">Recent Bookings</h2>
          <ul className="space-y-3">
            <li className="border-b pb-2">John Doe - Room 101 - 2 Adults</li>
            <li className="border-b pb-2">Jane Smith - Room 203 - 1 Adult, 1 Child</li>
            <li className="border-b pb-2">Ali Hussein - Room 110 - 3 Adults</li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          {!showCustomerForm && !showBookingForm ? (
            <>
              <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="flex flex-col space-y-3">
                <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700" onClick={() => setShowCustomerForm(true)}>
                  Add New Customer
                </button>
                <button className="bg-green-600 text-white py-2 rounded hover:bg-green-700" onClick={() => setShowBookingForm(true)}>
                  Add New Booking
                </button>
              </div>
            </>
          ) : showCustomerForm ? (
            <>
              <button onClick={() => setShowCustomerForm(false)} className="mb-4 px-3 py-1 bg-gray-300 hover:bg-gray-400 rounded text-sm">
                ← Back to Actions
              </button>
              <CustomerForm />
            </>
          ) : (
            <>
              <button onClick={() => setShowBookingForm(false)} className="mb-4 px-3 py-1 bg-gray-300 hover:bg-gray-400 rounded text-sm">
                ← Back to Actions
              </button>
              <BookingForm />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default HotelDashboard;
