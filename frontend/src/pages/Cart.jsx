import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Cart() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedUser, setSelectedUser] = useState('');
  const [cartData, setCartData] = useState(null);
  const [addForm, setAddForm] = useState({ productId: '', quantity: 1 });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    Promise.all([api.get('/users'), api.get('/products')]).then(([u, p]) => {
      setUsers(u.data);
      setProducts(p.data);
    });
  }, []);

  const fetchCart = async (userId) => {
    if (!userId) return;
    try {
      const res = await api.get(`/cart/${userId}`);
      setCartData(res.data);
    } catch {
      setCartData({ cartItems: [], totalBill: '0.00' });
    }
  };

  const handleUserChange = (e) => {
    setSelectedUser(e.target.value);
    setCartData(null);
    setMsg('');
    fetchCart(e.target.value);
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      await api.post('/cart', {
        userId: parseInt(selectedUser),
        productId: parseInt(addForm.productId),
        quantity: parseInt(addForm.quantity),
      });
      setMsg('✅ Product added to cart!');
      setAddForm({ productId: '', quantity: 1 });
      fetchCart(selectedUser);
    } catch (err) {
      setMsg('❌ ' + (err.response?.data?.message || 'Error'));
    }
    setLoading(false);
  };

  const handleUpdateQty = async (productId, quantity) => {
    if (quantity < 1) return;
    try {
      await api.put(`/cart/${selectedUser}/${productId}`, { quantity });
      fetchCart(selectedUser);
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    }
  };

  const handleRemove = async (productId) => {
    if (!window.confirm('Remove this product from cart?')) return;
    try {
      await api.delete(`/cart/${selectedUser}/${productId}`);
      fetchCart(selectedUser);
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-indigo-700 mb-6">🛒 Cart</h1>

      {/* Select User */}
      <div className="bg-white rounded-xl shadow p-5 mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-2">Select User</label>
        <select
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          value={selectedUser}
          onChange={handleUserChange}
        >
          <option value="">-- Select a User --</option>
          {users.map(u => (
            <option key={u.id} value={u.id}>{u.name} (ID: {u.id})</option>
          ))}
        </select>
      </div>

      {selectedUser && (
        <>
          {/* Add to Cart Form */}
          <div className="bg-white rounded-xl shadow p-5 mb-6">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">Add Product to Cart</h2>
            <form onSubmit={handleAddToCart} className="flex gap-3 flex-wrap">
              <select
                className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                value={addForm.productId}
                onChange={e => setAddForm({ ...addForm, productId: e.target.value })}
                required
              >
                <option value="">-- Select Product --</option>
                {products.map(p => (
                  <option key={p.id} value={p.id}>{p.name} — Rs. {parseFloat(p.price).toLocaleString()}</option>
                ))}
              </select>
              <input
                type="number"
                min="1"
                className="w-24 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                placeholder="Qty"
                value={addForm.quantity}
                onChange={e => setAddForm({ ...addForm, quantity: e.target.value })}
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition font-medium"
              >
                {loading ? 'Adding...' : 'Add to Cart'}
              </button>
            </form>
            {msg && <p className="mt-2 text-sm">{msg}</p>}
          </div>

          {/* Cart Items */}
          <div className="bg-white rounded-xl shadow p-5">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              Cart Items — <span className="text-indigo-600">{cartData?.user?.name}</span>
            </h2>

            {!cartData || cartData.cartItems.length === 0 ? (
              <p className="text-gray-400">Cart is empty.</p>
            ) : (
              <>
                <table className="w-full text-sm mb-4">
                  <thead>
                    <tr className="bg-indigo-50 text-indigo-700">
                      <th className="text-left px-3 py-2">Product</th>
                      <th className="text-left px-3 py-2">Price</th>
                      <th className="text-left px-3 py-2">Quantity</th>
                      <th className="text-left px-3 py-2">Subtotal</th>
                      <th className="text-left px-3 py-2">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartData.cartItems.map(item => (
                      <tr key={item.id} className="border-t hover:bg-gray-50">
                        <td className="px-3 py-2 font-medium">{item.product.name}</td>
                        <td className="px-3 py-2 text-gray-500">Rs. {parseFloat(item.product.price).toLocaleString()}</td>
                        <td className="px-3 py-2">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleUpdateQty(item.product.id, item.quantity - 1)}
                              className="w-7 h-7 rounded-full bg-gray-200 hover:bg-gray-300 font-bold text-lg leading-none"
                            >−</button>
                            <span className="w-6 text-center font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => handleUpdateQty(item.product.id, item.quantity + 1)}
                              className="w-7 h-7 rounded-full bg-gray-200 hover:bg-gray-300 font-bold text-lg leading-none"
                            >+</button>
                          </div>
                        </td>
                        <td className="px-3 py-2 text-green-600 font-semibold">
                          Rs. {(parseFloat(item.product.price) * item.quantity).toLocaleString()}
                        </td>
                        <td className="px-3 py-2">
                          <button
                            onClick={() => handleRemove(item.product.id)}
                            className="text-red-500 hover:text-red-700 font-medium text-xs border border-red-300 px-2 py-1 rounded"
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Total Bill */}
                <div className="flex justify-end">
                  <div className="bg-indigo-50 border border-indigo-200 rounded-xl px-6 py-4 text-right">
                    <p className="text-sm text-gray-500">Total Bill</p>
                    <p className="text-2xl font-bold text-indigo-700">
                      Rs. {parseFloat(cartData.totalBill).toLocaleString()}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
