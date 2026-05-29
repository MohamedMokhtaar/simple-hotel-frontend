// import React, { useState, useEffect } from 'react';

// const CustomerForm = () => {
//   const [form, setForm] = useState({
//     name: '',
//     tell: '',
//     sex: '',
//     passport: ''
//   });

//   const [customers, setCustomers] = useState([]);

//   // 📦 Load all customers from the backend
//   const fetchCustomers = async () => {
//     try {
//       const res = await fetch("http://localhost:9090/api/customers");
//       if (!res.ok) throw new Error("Failed to fetch customers");
//       const data = await res.json();
//       setCustomers(data);
//     } catch (err) {
//       console.error("Error loading customers:", err.message);
//     }
//   };

//   useEffect(() => {
//     fetchCustomers();
//   }, []);

//   // 🟡 Input change handler
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // ✅ Submit form to Spring Boot backend
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await fetch("http://localhost:9090/api/customers", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(form),
//       });

//       if (!response.ok) throw new Error("Failed to add customer");

//       const data = await response.json();
//       alert("Customer added successfully!");
//       setForm({ name: '', tell: '', sex: '', passport: '' });

//       // ✅ Reload list
//       fetchCustomers();
//     } catch (error) {
//       console.error("ERROR:", error.message);
//     }
//   };

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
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

//       <div className="bg-white p-6 rounded shadow">
//         <h3 className="text-xl font-semibold mb-3 text-green-700">Customer List</h3>
//         <table className="w-full table-auto border-collapse">
//           <thead>
//             <tr className="bg-gray-200">
//               <th className="border px-4 py-2">#</th>
//               <th className="border px-4 py-2">Name</th>
//               <th className="border px-4 py-2">Telephone</th>
//               <th className="border px-4 py-2">Gender</th>
//               <th className="border px-4 py-2">Passport</th>
//             </tr>
//           </thead>
//           <tbody>
//             {customers.map((cust, index) => (
//               <tr key={cust.cusNo} className="text-center">
//                 <td className="border px-4 py-2">{index + 1}</td>
//                 <td className="border px-4 py-2">{cust.name}</td>
//                 <td className="border px-4 py-2">{cust.tell}</td>
//                 <td className="border px-4 py-2">{cust.sex}</td>
//                 <td className="border px-4 py-2">{cust.passport}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default CustomerForm;
import React, { useState, useEffect } from 'react';

const CustomerForm = () => {
  const [form, setForm] = useState({
    name: '',
    tell: '',
    sex: '',
    passport: ''
  });

  const [customers, setCustomers] = useState([]);
  const [editId, setEditId] = useState(null);

  // 📦 Load all customers from the backend
  const fetchCustomers = async () => {
    try {
      const res = await fetch("http://localhost:9090/api/customers");
      if (!res.ok) throw new Error("Failed to fetch customers");
      const data = await res.json();
      setCustomers(data);
    } catch (err) {
      console.error("Error loading customers:", err.message);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // 🟡 Input change handler
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Submit form to Spring Boot backend (Add or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editId
      ? `http://localhost:9090/api/customers/${editId}`
      : "http://localhost:9090/api/customers";
    const method = editId ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error("Failed to save customer");

      alert(editId ? "Customer updated successfully!" : "Customer added successfully!");
      setForm({ name: '', tell: '', sex: '', passport: '' });
      setEditId(null);
      fetchCustomers();
    } catch (error) {
      console.error("ERROR:", error.message);
    }
  };

  // 🗑 Delete customer
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this customer?")) return;

    try {
      const response = await fetch(`http://localhost:9090/api/customers/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete customer");
      alert("Customer deleted.");
      fetchCustomers();
    } catch (error) {
      console.error("Delete error:", error.message);
    }
  };

  // ✏️ Load customer data into form for editing
  const handleEdit = (cust) => {
    setForm({
      name: cust.name,
      tell: cust.tell,
      sex: cust.sex,
      passport: cust.passport,
    });
    setEditId(cust.cusNo);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <form onSubmit={handleSubmit} className="mb-6 bg-white p-6 rounded shadow-md">
        <h3 className="text-2xl font-semibold mb-4 text-blue-700">
          {editId ? "Edit Customer" : "Add New Customer"}
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="tell"
            value={form.tell}
            onChange={handleChange}
            placeholder="Telephone"
            className="border p-2 rounded"
            required
          />
          <select
            name="sex"
            value={form.sex}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <input
            type="text"
            name="passport"
            value={form.passport}
            onChange={handleChange}
            placeholder="Passport"
            className="border p-2 rounded"
            required
          />
        </div>
        <div className="mt-4 flex gap-4">
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {editId ? "Update Customer" : "Add Customer"}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setForm({ name: '', tell: '', sex: '', passport: '' });
                setEditId(null);
              }}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <div className="bg-white p-6 rounded shadow">
        <h3 className="text-xl font-semibold mb-3 text-green-700">Customer List</h3>
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-4 py-2">#</th>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Telephone</th>
              <th className="border px-4 py-2">Gender</th>
              <th className="border px-4 py-2">Passport</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((cust, index) => (
              <tr key={cust.cusNo} className="text-center">
                <td className="border px-4 py-2">{index + 1}</td>
                <td className="border px-4 py-2">{cust.name}</td>
                <td className="border px-4 py-2">{cust.tell}</td>
                <td className="border px-4 py-2">{cust.sex}</td>
                <td className="border px-4 py-2">{cust.passport}</td>
                <td className="border px-4 py-2 space-x-2">
                  <button
                    onClick={() => handleEdit(cust)}
                    className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(cust.cusNo)}
                    className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerForm;
