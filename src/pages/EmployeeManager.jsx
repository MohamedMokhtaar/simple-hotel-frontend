import React, { useState, useEffect } from 'react';

const EmployeeManager = () => {
  const [form, setForm] = useState({
    name: '',
    tell: '',
    sex: '',
    year: '',
    res_name: '',
    res_tell: '',
    reg_date: ''
  });

  const [employees, setEmployees] = useState([]);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');

  const apiUrl = 'http://localhost:9090/api/employees'; // Adjust if needed

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await fetch(apiUrl);
      if (!res.ok) throw new Error('Failed to load employees');
      const data = await res.json();
      setEmployees(Array.isArray(data) ? data : []);
      setMessage('');
    } catch (error) {
      console.error('Employee service unavailable:', error);
      setEmployees([]);
      setMessage('Employee service is not available. Showing frontend-only mode.');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editId ? 'PUT' : 'POST';
    const url = editId ? `${apiUrl}/${editId}` : apiUrl;

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (!res.ok) throw new Error('Failed to save employee');

      await fetchEmployees();
      resetForm();
    } catch (error) {
      console.error('Employee save failed:', error);
      setMessage('Could not save employee because the employee service is not available.');
    }
  };

  const handleEdit = (emp) => {
    setForm(emp);
    setEditId(emp.emp_no);
  };

  const resetForm = () => {
    setForm({
      name: '',
      tell: '',
      sex: '',
      year: '',
      res_name: '',
      res_tell: '',
      reg_date: ''
    });
    setEditId(null);
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete employee');
      fetchEmployees();
    } catch (error) {
      console.error('Employee delete failed:', error);
      setMessage('Could not delete employee because the employee service is not available.');
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-xl font-bold mb-4">{editId ? 'Edit' : 'Add'} Employee</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 mb-8">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required className="border p-2" />
        <input name="tell" value={form.tell} onChange={handleChange} placeholder="Phone" required className="border p-2" />
        <input name="sex" value={form.sex} onChange={handleChange} placeholder="Sex" required className="border p-2" />
        <input name="year" value={form.year} onChange={handleChange} placeholder="Birth Year" required className="border p-2" />
        <input name="res_name" value={form.res_name} onChange={handleChange} placeholder="Resident Name" className="border p-2" />
        <input name="res_tell" value={form.res_tell} onChange={handleChange} placeholder="Resident Phone" className="border p-2" />
        <input type="date" name="reg_date" value={form.reg_date} onChange={handleChange} className="border p-2" />

        <button type="submit" className="col-span-2 bg-blue-600 text-white py-2 rounded">
          {editId ? 'Update' : 'Create'}
        </button>
      </form>

      <h3 className="text-lg font-semibold mb-2">Employee List</h3>
      {message && <p className="mb-4 text-red-500">{message}</p>}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2">ID</th>
            <th className="border px-2">Name</th>
            <th className="border px-2">Phone</th>
            <th className="border px-2">Sex</th>
            <th className="border px-2">Year</th>
            <th className="border px-2">Reg Date</th>
            <th className="border px-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="7" className="border px-2 py-2 text-center text-gray-500">
                No employees available.
              </td>
            </tr>
          ) : (
            employees.map(emp => (
              <tr key={emp.emp_no}>
                <td className="border px-2">{emp.emp_no}</td>
                <td className="border px-2">{emp.name}</td>
                <td className="border px-2">{emp.tell}</td>
                <td className="border px-2">{emp.sex}</td>
                <td className="border px-2">{emp.year}</td>
                <td className="border px-2">{emp.reg_date}</td>
                <td className="border px-2 space-x-2">
                  <button onClick={() => handleEdit(emp)} className="bg-yellow-400 px-2 py-1 rounded">Edit</button>
                  <button onClick={() => handleDelete(emp.emp_no)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeManager;
