// // import React, { useState, useEffect } from 'react';

// // const RoomManager = () => {
// //   const [rooms, setRooms] = useState([]);
// //   const [form, setForm] = useState({
// //     Rm_name: '',
// //     Rm_type: '',
// //     Rm_price: '',
// //     Rm_description: '',
// //     AvilibaleRooms: 1
// //   });
// //   const [editId, setEditId] = useState(null);

// //   const fetchRooms = async () => {
// //     try {
// //       const res = await fetch('http://localhost:9090/api/Rooming/all');
// //       const data = await res.json();

// //       if (Array.isArray(data)) {
// //         setRooms(data);
// //       } else {
// //         console.error('API returned non-array:', data);
// //         setRooms([]);
// //       }
// //     } catch (err) {
// //       console.error('Error fetching rooms:', err);
// //       setRooms([]);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchRooms();
// //   }, []);

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     const method = editId ? 'PUT' : 'POST';
// //     const url = editId
// //       ? `http://localhost:9090/api/Rooming/${editId}`
// //       : 'http://localhost:9090/api/Rooming';

// //     console.log("Submitting to:", url, "with data:", form);

// //     try {
// //       const res = await fetch(url, {
// //         method,
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify(form)
// //       });

// //       if (res.ok) {
// //         alert(editId ? 'Room updated' : 'Room added');
// //         fetchRooms();
// //         setForm({
// //           Rm_name: '',
// //           Rm_type: '',
// //           Rm_price: '',
// //           Rm_description: '',
// //           AvilibaleRooms: 1
// //         });
// //         setEditId(null);
// //       } else {
// //         const text = await res.text();
// //         console.error("Server responded with error:", text);
// //         alert('Failed to save room');
// //       }
// //     } catch (err) {
// //       console.error('Error submitting form:', err);
// //       alert('Fetch failed: could not reach backend');
// //     }
// //   };

// //   const handleEdit = (room) => {
// //     setForm({
// //       Rm_name: room.Rm_name,
// //       Rm_type: room.Rm_type,
// //       Rm_price: room.Rm_price,
// //       Rm_description: room.Rm_description,
// //       AvilibaleRooms: room.AvilibaleRooms
// //     });
// //     setEditId(room.rm_no);
// //   };

// //   const handleDelete = async (id) => {
// //     if (window.confirm('Are you sure you want to delete this room?')) {
// //       try {
// //         await fetch(`http://localhost:9090/api/Rooming/${id}`, {
// //           method: 'DELETE'
// //         });
// //         fetchRooms();
// //       } catch (err) {
// //         console.error('Error deleting room:', err);
// //       }
// //     }
// //   };

// //   return (
// //     <div className="p-6 max-w-5xl mx-auto">
// //       <h2 className="text-3xl font-bold text-center text-blue-800 mb-6">Room Management</h2>

// //       <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-4 mb-6 space-y-4">
// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //           <input
// //             type="text"
// //             name="Rm_name"
// //             placeholder="Room Name"
// //             value={form.Rm_name}
// //             onChange={handleChange}
// //             required
// //             className="p-2 border rounded w-full"
// //           />
// //           <input
// //             type="text"
// //             name="Rm_type"
// //             placeholder="Room Type"
// //             value={form.Rm_type}
// //             onChange={handleChange}
// //             required
// //             className="p-2 border rounded w-full"
// //           />
// //           <input
// //             type="number"
// //             name="Rm_price"
// //             placeholder="Price"
// //             value={form.Rm_price}
// //             onChange={handleChange}
// //             required
// //             className="p-2 border rounded w-full"
// //           />
// //           <input
// //             type="text"
// //             name="Rm_description"
// //             placeholder="Description"
// //             value={form.Rm_description}
// //             onChange={handleChange}
// //             required
// //             className="p-2 border rounded w-full"
// //           />
// //           <select
// //             name="AvilibaleRooms"
// //             value={form.AvilibaleRooms}
// //             onChange={handleChange}
// //             className="p-2 border rounded w-full"
// //           >
// //             <option value="1">Available</option>
// //             <option value="0">Not Available</option>
// //           </select>
// //         </div>

// //         <button
// //           type="submit"
// //           className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
// //         >
// //           {editId ? 'Update Room' : 'Add Room'}
// //         </button>
// //       </form>

// //       <div className="bg-white shadow-md rounded-lg p-4">
// //         <h3 className="text-xl font-bold mb-4 text-blue-700">Available Rooms</h3>
// //         <table className="w-full table-auto border">
// //           <thead className="bg-blue-100 text-left">
// //             <tr>
// //               <th className="p-2">Room No</th>
// //               <th className="p-2">Name</th>
// //               <th className="p-2">Type</th>
// //               <th className="p-2">Price</th>
// //               <th className="p-2">Description</th>
// //               <th className="p-2">Available</th>
// //               <th className="p-2">Actions</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {rooms.map((room) => (
// //               <tr key={room.rm_no} className="border-t hover:bg-gray-50">
// //                 <td className="p-2">{room.rm_no}</td>
// //                 <td className="p-2">{room.Rm_name}</td>
// //                 <td className="p-2">{room.Rm_type}</td>
// //                 <td className="p-2">${room.Rm_price}</td>
// //                 <td className="p-2">{room.Rm_description}</td>
// //                 <td className="p-2">
// //                   {room.AvilibaleRooms ? (
// //                     <span className="text-green-600 font-semibold">Yes</span>
// //                   ) : (
// //                     <span className="text-red-600 font-semibold">No</span>
// //                   )}
// //                 </td>
// //                 <td className="p-2 space-x-2">
// //                   <button
// //                     onClick={() => handleEdit(room)}
// //                     className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
// //                   >
// //                     Edit
// //                   </button>
// //                   <button
// //                     onClick={() => handleDelete(room.rm_no)}
// //                     className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
// //                   >
// //                     Delete
// //                   </button>
// //                 </td>
// //               </tr>
// //             ))}
// //             {rooms.length === 0 && (
// //               <tr>
// //                 <td colSpan="7" className="text-center p-4 text-gray-500">
// //                   No rooms available.
// //                 </td>
// //               </tr>
// //             )}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // };

// // export default RoomManager;
// // RoomManager.jsx
// import React, { useState, useEffect } from 'react';

// const RoomManager = () => {
//   const [rooms, setRooms] = useState([]);
// const [form, setForm] = useState({
//   Rm_name: '',
//   Rm_type: '',
//   Rm_price: '',
//   Rm_description: '',
//   AvilibaleRooms: 1, //  Set default to avoid null
//   booked: false       //  Include this if required
// });
//   const [editId, setEditId] = useState(null);

//   // Fetch all rooms
//   const fetchRooms = async () => {
//     try {
//       const res = await fetch('http://localhost:9090/api/Rooming/all');
//       const data = await res.json();
//       setRooms(Array.isArray(data) ? data : []);
//     } catch (err) {
//       console.error('Error fetching rooms:', err);
//     }
//   };

//   useEffect(() => {
//     fetchRooms();
//   }, []);

//   // ✅ Handle input change
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // ✅ Submit form (Add or Update)
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const method = editId ? 'PUT' : 'POST';
//     const url = editId
//       ? `http://localhost:9090/api/Rooming/${editId}`
//       : 'http://localhost:9090/api/Rooming';

//     try {
//       const res = await fetch(url, {
//         method,
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(form)
//       });

//       if (res.ok) {
//         alert(editId ? 'Room updated' : 'Room added');
//         fetchRooms();
//         setForm({
//           Rm_name: '',
//           Rm_type: '',
//           Rm_price: '',
//           Rm_description: '',
//           AvilibaleRooms: 1
//         });
//         setEditId(null);
//       } else {
//         const text = await res.text();
//         console.error('Server error:', text);
//         alert('Failed to save room');
//       }
//     } catch (err) {
//       console.error('Submit error:', err);
//       alert('Backend unreachable');
//     }
//   };

//   // ✅ Load room to form for editing
//   const handleEdit = (room) => {
//     setForm({
//       Rm_name: room.Rm_name,
//       Rm_type: room.Rm_type,
//       Rm_price: room.Rm_price,
//       Rm_description: room.Rm_description,
//       AvilibaleRooms: room.AvilibaleRooms
//     });
//     setEditId(room.rm_no);
//   };

//   // ✅ Delete room
//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this room?')) {
//       try {
//         await fetch(`http://localhost:9090/api/Rooming/${id}`, {
//           method: 'DELETE'
//         });
//         fetchRooms();
//       } catch (err) {
//         console.error('Error deleting room:', err);
//       }
//     }
//   };

//   return (
//     <div className="p-6 max-w-5xl mx-auto">
//       <h2 className="text-3xl font-bold text-center text-blue-800 mb-6">Room Management</h2>

//       {/* 🟦 Room Form */}
//       <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-4 mb-6 space-y-4">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <input
//             type="text"
//             name="Rm_name"
//             placeholder="Room Name"
//             value={form.Rm_name}
//             onChange={handleChange}
//             required
//             className="p-2 border rounded w-full"
//           />
//           <input
//             type="text"
//             name="Rm_type"
//             placeholder="Room Type"
//             value={form.Rm_type}
//             onChange={handleChange}
//             required
//             className="p-2 border rounded w-full"
//           />
//           <input
//             type="number"
//             name="Rm_price"
//             placeholder="Price"
//             value={form.Rm_price}
//             onChange={handleChange}
//             required
//             className="p-2 border rounded w-full"
//           />
//           <input
//             type="text"
//             name="Rm_description"
//             placeholder="Description"
//             value={form.Rm_description}
//             onChange={handleChange}
//             required
//             className="p-2 border rounded w-full"
//           />
//           <select
//             name="AvilibaleRooms"
//             value={form.AvilibaleRooms}
//             onChange={handleChange}
//             className="p-2 border rounded w-full"
//           >
//             <option value="1">Available</option>
//             <option value="0">Not Available</option>
//           </select>
//         </div>

//         <button
//           type="submit"
//           className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
//         >
//           {editId ? 'Update Room' : 'Add Room'}
//         </button>
//       </form>

//       {/* 🟩 Room Table */}
//       <div className="bg-white shadow-md rounded-lg p-4">
//         <h3 className="text-xl font-bold mb-4 text-blue-700">Available Rooms</h3>
//         <table className="w-full table-auto border">
//           <thead className="bg-blue-100 text-left">
//             <tr>
//               <th className="p-2">Room No</th>
//               <th className="p-2">Name</th>
//               <th className="p-2">Type</th>
//               <th className="p-2">Price</th>
//               <th className="p-2">Description</th>
//               <th className="p-2">Available</th>
//               <th className="p-2">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {rooms.map((room) => (
//               <tr key={room.rm_no} className="border-t hover:bg-gray-50">
//                 <td className="p-2">{room.rm_no}</td>
//                 <td className="p-2">{room.Rm_name}</td>
//                 <td className="p-2">{room.Rm_type}</td>
//                 <td className="p-2">${room.Rm_price}</td>
//                 <td className="p-2">{room.Rm_description}</td>
//                 <td className="p-2">
//                   {room.AvilibaleRooms ? (
//                     <span className="text-green-600 font-semibold">Yes</span>
//                   ) : (
//                     <span className="text-red-600 font-semibold">No</span>
//                   )}
//                 </td>
//                 <td className="p-2 space-x-2">
//                   <button
//                     onClick={() => handleEdit(room)}
//                     className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
//                   >
//                     Edit
//                   </button>
//                   <button
//                     onClick={() => handleDelete(room.rm_no)}
//                     className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//             {rooms.length === 0 && (
//               <tr>
//                 <td colSpan="7" className="text-center p-4 text-gray-500">
//                   No rooms available.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default RoomManager;


// import React, { useState, useEffect } from 'react';

// const RoomManager = () => {
//   const [rooms, setRooms] = useState([]);
//   const [form, setForm] = useState({
//     rm_name: '',
//     rm_type: '',
//     rm_price: '',
//     rm_description: '',
//     availableRooms: 1,
//     totalRooms: 1,
//     booked: false
//   });
//   const [editId, setEditId] = useState(null);

//   const fetchRooms = async () => {
//     try {
//       const res = await fetch('http://localhost:9090/api/rooms');
//       const data = await res.json();
//       setRooms(Array.isArray(data) ? data : []);
//     } catch (err) {
//       console.error('Error fetching rooms:', err);
//     }
//   };

//   useEffect(() => {
//     fetchRooms();
//   }, []);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const method = editId ? 'PUT' : 'POST';
//     const url = editId
//       ? `http://localhost:9090/api/rooms/${editId}`
//       : 'http://localhost:9090/api/rooms';

//     try {
//       const res = await fetch(url, {
//         method,
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           ...form,
//           // Convert rm_price, availableRooms, totalRooms to proper types
//           rm_price: parseFloat(form.rm_price),
//           availableRooms: parseInt(form.availableRooms, 10),
//           totalRooms: parseInt(form.totalRooms, 10)
//         })
//       });

//       if (res.ok) {
//         alert(editId ? 'Room updated' : 'Room added');
//         fetchRooms();
//         setForm({
//           rm_name: '',
//           rm_type: '',
//           rm_price: '',
//           rm_description: '',
//           availableRooms: 1,
//           totalRooms: 1,
//           booked: false
//         });
//         setEditId(null);
//       } else {
//         const text = await res.text();
//         console.error('Server error:', text);
//         alert('Failed to save room');
//       }
//     } catch (err) {
//       console.error('Submit error:', err);
//       alert('Backend unreachable');
//     }
//   };

//   const handleEdit = (room) => {
//     setForm({
//       rm_name: room.rm_name,
//       rm_type: room.rm_type,
//       rm_price: room.rm_price,
//       rm_description: room.rm_description,
//       availableRooms: room.availableRooms,
//       totalRooms: room.totalRooms,
//       booked: room.booked
//     });
//     setEditId(room.rm_no);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this room?')) {
//       try {
//         await fetch(`http://localhost:9090/api/rooms/${id}`, {
//           method: 'DELETE'
//         });
//         fetchRooms();
//       } catch (err) {
//         console.error('Error deleting room:', err);
//       }
//     }
//   };

//   return (
//     <div className="p-6 max-w-5xl mx-auto">
//       <h2 className="text-3xl font-bold text-center text-blue-800 mb-6">Room Management</h2>

//       <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-4 mb-6 space-y-4">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <input
//             type="text"
//             name="rm_name"
//             placeholder="Room Name"
//             value={form.rm_name}
//             onChange={handleChange}
//             required
//             className="p-2 border rounded w-full"
//           />
//           <input
//             type="text"
//             name="rm_type"
//             placeholder="Room Type"
//             value={form.rm_type}
//             onChange={handleChange}
//             required
//             className="p-2 border rounded w-full"
//           />
//           <input
//             type="number"
//             step="0.01"
//             name="rm_price"
//             placeholder="Price"
//             value={form.rm_price}
//             onChange={handleChange}
//             required
//             className="p-2 border rounded w-full"
//           />
//           <input
//             type="text"
//             name="rm_description"
//             placeholder="Description"
//             value={form.rm_description}
//             onChange={handleChange}
//             required
//             className="p-2 border rounded w-full"
//           />
//           <input
//             type="number"
//             name="availableRooms"
//             placeholder="Available Rooms"
//             value={form.availableRooms}
//             onChange={handleChange}
//             min="0"
//             className="p-2 border rounded w-full"
//           />
//           <input
//             type="number"
//             name="totalRooms"
//             placeholder="Total Rooms"
//             value={form.totalRooms}
//             onChange={handleChange}
//             min="0"
//             className="p-2 border rounded w-full"
//           />
//           <label className="flex items-center">
//             <input
//               type="checkbox"
//               name="booked"
//               checked={form.booked}
//               onChange={handleChange}
//               className="mr-2"
//             />
//             Booked?
//           </label>
//         </div>

//         <button
//           type="submit"
//           className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
//         >
//           {editId ? 'Update Room' : 'Add Room'}
//         </button>
//       </form>

//       <div className="bg-white shadow-md rounded-lg p-4">
//         <h3 className="text-xl font-bold mb-4 text-blue-700">Available Rooms</h3>
//         <table className="w-full table-auto border">
//           <thead className="bg-blue-100 text-left">
//             <tr>
//               <th className="p-2">Room No</th>
//               <th className="p-2">Name</th>
//               <th className="p-2">Type</th>
//               <th className="p-2">Price</th>
//               <th className="p-2">Description</th>
//               <th className="p-2">Available</th>
//               <th className="p-2">Total</th>
//               <th className="p-2">Booked</th>
//               <th className="p-2">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {rooms.length === 0 ? (
//               <tr>
//                 <td colSpan="9" className="text-center p-4 text-gray-500">
//                   No rooms available.
//                 </td>
//               </tr>
//             ) : (
//               rooms.map((room) => (
//                 <tr key={room.rm_no} className="border-t hover:bg-gray-50">
//                   <td className="p-2">{room.rm_no}</td>
//                   <td className="p-2">{room.rm_name}</td>
//                   <td className="p-2">{room.rm_type}</td>
//                   <td className="p-2">${room.rm_price}</td>
//                   <td className="p-2">{room.rm_description}</td>
//                   <td className="p-2">{room.availableRooms}</td>
//                   <td className="p-2">{room.totalRooms}</td>
//                   <td className="p-2">
//                     {room.booked ? (
//                       <span className="text-red-600">Yes</span>
//                     ) : (
//                       <span className="text-green-600">No</span>
//                     )}
//                   </td>
//                   <td className="p-2 space-x-2">
//                     <button
//                       onClick={() => handleEdit(room)}
//                       className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
//                     >
//                       Edit
//                     </button>
//                     <button
//                       onClick={() => handleDelete(room.rm_no)}
//                       className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default RoomManager;
import React, { useState, useEffect } from "react";

const RoomManager = () => {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({
    rm_name: "",
    rm_type: "",
    rm_price: "", // input as string, converted to float before sending
    booked: false,
    statusRoom: "Available" // default value
  });
  const [editId, setEditId] = useState(null);

  const fetchRooms = async () => {
    try {
      const res = await fetch("http://localhost:9090/api/rooms");
      const data = await res.json();
      setRooms(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching rooms:", err);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      rm_price: parseFloat(form.rm_price),
    };

    const url = editId
      ? `http://localhost:9090/api/rooms/${editId}`
      : "http://localhost:9090/api/rooms";
    const method = editId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Backend error:", errorText);
        alert("Failed to save room: " + errorText);
        return;
      }

      alert(editId ? "Room updated" : "Room added");
      fetchRooms();
      setForm({
        rm_name: "",
        rm_type: "",
        rm_price: "",
        booked: false,
        statusRoom: "Available"
      });
      setEditId(null);
    } catch (err) {
      console.error("Submit error:", err);
      alert("Backend unreachable");
    }
  };

  const handleEdit = (room) => {
    setForm({
      rm_name: room.rm_name,
      rm_type: room.rm_type,
      rm_price: room.rm_price.toString(),
      booked: room.booked,
      statusRoom: room.statusRoom
    });
    setEditId(room.rm_no);
  };

  const resetForm = () => {
    setEditId(null);
    setForm({
      rm_name: "",
      rm_type: "",
      rm_price: "",
      booked: false,
      statusRoom: "Available"
    });
  };
// calcutate room using effect hook fetch 
// const totalRooms = rooms.length;
// const bookedRooms = rooms.filter((r) => r.booked).length;
// const availableRooms = rooms.filter((r) => !r.booked).length;
 // 


  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this room?")) {
      try {
        const res = await fetch(`http://localhost:9090/api/rooms/${id}`, {
          method: "DELETE",
        });
        if (!res.ok) {
          const errorText = await res.text();
          console.error("Delete error:", errorText);
          alert("Failed to delete room: " + errorText);
          return;
        }
        fetchRooms();
      } catch (err) {
        console.error("Error deleting room:", err);
        alert("Delete failed");
      }
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-blue-800 mb-6">
        Room Management
      </h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-4 mb-6 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="rm_name"
            placeholder="Room Name"
            value={form.rm_name}
            onChange={handleChange}
            required
            className="p-2 border rounded w-full"
          />
          <input
            type="text"
            name="rm_type"
            placeholder="Room Type"
            value={form.rm_type}
            onChange={handleChange}
            required
            className="p-2 border rounded w-full"
          />
          <input
            type="number"
            // step="0.01"
            name="rm_price"
            placeholder="Price"
            value={form.rm_price}
            onChange={handleChange}
            required
            className="p-2 border rounded w-full"
          />
          <input
            type="text"
            name="statusRoom"
            placeholder="Status (e.g. Available)"
            value={form.statusRoom}
            onChange={handleChange}
            required
            className="p-2 border rounded w-full"
          />
          <label className="flex items-center">
            <input
              type="checkbox"
              name="booked"
              checked={form.booked}
              onChange={handleChange}
              className="mr-2"
            />
            Booked?
          </label>
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
        >
          {editId ? "Update Room" : "Add Room"}
        </button>
        {editId && (
          <button
            type="button"
            className="ml-4 bg-gray-400 hover:bg-gray-500 text-white px-6 py-2 rounded"
            onClick={resetForm}
          >
            Cancel
          </button>
        )}
      </form>

      <div className="bg-white shadow-md rounded-lg p-4">
        <h3 className="text-xl font-bold mb-4 text-blue-700">All Rooms</h3>
        <table className="w-full table-auto border">
          <thead className="bg-blue-100 text-left">
            <tr>
              <th className="p-2">Room No</th>
              <th className="p-2">Name</th>
              <th className="p-2">Type</th>
              <th className="p-2">Price</th>
              <th className="p-2">Status</th>
              <th className="p-2">Booked</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rooms.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center p-4 text-gray-500">
                  No rooms available.
                </td>
              </tr>
            ) : (
              rooms.map((room) => (
                <tr key={room.rm_no} className="border-t hover:bg-gray-50">
                  <td className="p-2">{room.rm_no}</td>
                  <td className="p-2">{room.rm_name}</td>
                  <td className="p-2">{room.rm_type}</td>
                  <td className="p-2">${room.rm_price}</td>
                  <td className="p-2">{room.statusRoom}</td>
                  <td className="p-2">
                    {room.booked ? (
                      <span className="text-red-600">Yes</span>
                    ) : (
                      <span className="text-green-600">No</span>
                    )}
                  </td>
                  <td className="p-2 space-x-2">
                    <button
                      onClick={() => handleEdit(room)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(room.rm_no)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RoomManager;
