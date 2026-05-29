 import React, { useState, useEffect } from 'react';

const MedicineManager = () => {
  const [medicines, setMedicines] = useState([]);
  const [form, setForm] = useState({
    name: '',
    brand: '',
    price: '',
    quantity: '',
    expiryDate: '', // changed from expiry_date
    description: ''
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const res = await fetch('http://localhost:6060/api/medicines/All');
      const data = await res.json();
      setMedicines(data);
    } catch (err) {
      console.error('Error fetching medicines:', err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editId
      ? `http://localhost:6060/api/medicines/medicines/${editId}`
      : 'http://localhost:6060/api/medicines';

    try {
      const res = await fetch(url, {
        method: editId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (res.ok) {
        alert(editId ? 'Medicine updated' : 'Medicine added');
        fetchMedicines();
        setForm({ name: '', brand: '', price: '', quantity: '', expiryDate: '', description: '' });
        setEditId(null);
      } else {
        alert('❌ Failed to save medicine');
      }
    } catch (err) {
      console.error('Error submitting medicine:', err);
    }
  };

  const handleEdit = (medicine) => {
    setForm(medicine);
    setEditId(medicine.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this medicine?')) {
      try {
        await fetch(`http://localhost:6060/api/medicines/medicines/${id}`, {
          method: 'DELETE'
        });
        fetchMedicines();
      } catch (err) {
        console.error('Error deleting medicine:', err);
      }
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Pharmacy Medicine Manager</h2>

      <form onSubmit={handleSubmit} className="grid gap-4 grid-cols-1 md:grid-cols-2 bg-white p-4 rounded shadow">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required className="border p-2 rounded" />
        <input name="brand" value={form.brand} onChange={handleChange} placeholder="Brand" className="border p-2 rounded" />
        <input name="price" value={form.price} onChange={handleChange} placeholder="Price" type="number" required className="border p-2 rounded" />
        <input name="quantity" value={form.quantity} onChange={handleChange} placeholder="Quantity" type="number" required className="border p-2 rounded" />
        <input name="expiryDate" value={form.expiryDate} onChange={handleChange} placeholder="Expiry Date" type="date" required className="border p-2 rounded" />
        <input name="description" value={form.description} onChange={handleChange} placeholder="Description" className="border p-2 rounded col-span-1 md:col-span-2" />
        <button type="submit" className="col-span-1 md:col-span-2 bg-blue-600 text-white py-2 px-4 rounded">
          {editId ? 'Update Medicine' : 'Add Medicine'}
        </button>
      </form>

      <table className="w-full mt-6 table-auto border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2">ID</th>
            <th className="p-2">Name</th>
            <th className="p-2">Brand</th>
            <th className="p-2">Price</th>
            <th className="p-2">Quantity</th>
            <th className="p-2">Expiry</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(medicines) && medicines.map((med) => (
            <tr key={med.id} className="text-center border-t">
              <td className="p-2">{med.id}</td>
              <td className="p-2">{med.name}</td>
              <td className="p-2">{med.brand}</td>
              <td className="p-2">${med.price}</td>
              <td className="p-2">{med.quantity}</td>
              <td className="p-2">{med.expiryDate}</td>
              <td className="p-2">
                <button onClick={() => handleEdit(med)} className="bg-yellow-500 text-white px-2 py-1 rounded mr-2">Edit</button>
                <button onClick={() => handleDelete(med.id)} className="bg-red-600 text-white px-2 py-1 rounded">Delete</button>
              </td>
            </tr>
          ))}
          {(!Array.isArray(medicines) || medicines.length === 0) && (
            <tr>
              <td colSpan="7" className="p-4 text-gray-500 text-center">No medicines found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MedicineManager;
