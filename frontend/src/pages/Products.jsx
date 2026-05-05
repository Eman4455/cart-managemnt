import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', description: '', userId: '' });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const fetchAll = async () => {
    const [p, u] = await Promise.all([api.get('/products'), api.get('/users')]);
    setProducts(p.data);
    setUsers(u.data);
  };

  useEffect(() => { fetchAll(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      await api.post('/products', { ...form, price: parseFloat(form.price), userId: parseInt(form.userId) });
      setForm({ name: '', price: '', description: '', userId: '' });
      setMsg('✅ Product created!');
      fetchAll();
    } catch (err) {
      setMsg('❌ ' + (err.response?.data?.message || 'Error'));
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-indigo-700 mb-6">Products</h1>

      {/* Create Product Form */}
      <div className="bg-white rounded-xl shadow p-5 mb-8">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">Add Product</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3">
          <input
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Product Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Price (e.g. 999.99)"
            type="number"
            step="0.01"
            value={form.price}
            onChange={e => setForm({ ...form, price: e.target.value })}
            required
          />
          <input
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 col-span-2"
            placeholder="Description (optional)"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
          />
          <select
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 col-span-2"
            value={form.userId}
            onChange={e => setForm({ ...form, userId: e.target.value })}
            required
          >
            <option value="">-- Select Owner (User) --</option>
            {users.map(u => (
              <option key={u.id} value={u.id}>{u.name} (ID: {u.id})</option>
            ))}
          </select>
          <button
            type="submit"
            disabled={loading}
            className="col-span-2 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-medium"
          >
            {loading ? 'Adding...' : 'Add Product'}
          </button>
          {msg && <p className="col-span-2 text-sm">{msg}</p>}
        </form>
      </div>

      {/* Products List */}
      <div className="bg-white rounded-xl shadow p-5">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">All Products</h2>
        {products.length === 0 ? (
          <p className="text-gray-400">No products yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-indigo-50 text-indigo-700">
                <th className="text-left px-3 py-2">ID</th>
                <th className="text-left px-3 py-2">Name</th>
                <th className="text-left px-3 py-2">Price</th>
                <th className="text-left px-3 py-2">Description</th>
                <th className="text-left px-3 py-2">Owner</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} className="border-t hover:bg-gray-50">
                  <td className="px-3 py-2 text-gray-500">{p.id}</td>
                  <td className="px-3 py-2 font-medium">{p.name}</td>
                  <td className="px-3 py-2 text-green-600 font-semibold">Rs. {parseFloat(p.price).toLocaleString()}</td>
                  <td className="px-3 py-2 text-gray-500">{p.description || '—'}</td>
                  <td className="px-3 py-2 text-indigo-600">{p.user?.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
