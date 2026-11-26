import { useState, useEffect } from 'react';

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', shop: '', size: 'M', price: '' });

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // Add a new outfit to the backend
  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!form.name || !form.shop || !form.price) return;

    const response = await fetch('http://localhost:5000/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const created = await response.json();

    setProducts([created, ...products]);
    setForm({ name: '', shop: '', size: 'M', price: '' });
  };

  // Reserve an item and get the 4-digit Pickup PIN
  const handleReserve = async (id) => {
    const response = await fetch(`http://localhost:5000/api/products/${id}/reserve`, {
      method: 'POST',
    });
    const updated = await response.json();
    setProducts(products.map((p) => (p.id === id ? updated : p)));
  };

  return (
    <div style={{ maxWidth: '850px', margin: '40px auto', fontFamily: 'sans-serif', padding: '0 20px' }}>
      <h1>Fashion Connect — Reserve & Try Nearby</h1>
      <p style={{ color: '#555', marginBottom: '24px' }}>
        Lock your size at a local store for 24 hours and show your Pickup PIN at the trial room.
      </p>

      {/* Shopkeeper Quick-Add Form */}
      <form
        onSubmit={handleAddProduct}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          backgroundColor: '#f3f4f6',
          padding: '16px',
          borderRadius: '10px',
          marginBottom: '28px',
        }}
      >
        <input
          placeholder="Outfit Name (e.g. Denim Jacket)"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={{ flex: '2', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
        />
        <input
          placeholder="Shop Name & Area"
          value={form.shop}
          onChange={(e) => setForm({ ...form, shop: e.target.value })}
          style={{ flex: '2', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
        />
        <select
          value={form.size}
          onChange={(e) => setForm({ ...form, size: e.target.value })}
          style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
        >
          <option value="S">Size S</option>
          <option value="M">Size M</option>
          <option value="L">Size L</option>
          <option value="XL">Size XL</option>
        </select>
        <input
          type="number"
          placeholder="Price (₹)"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          style={{ width: '100px', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
        />
        <button
          type="submit"
          style={{
            padding: '8px 16px',
            backgroundColor: '#2563eb',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          + Add Stock
        </button>
      </form>

      {/* Product Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
        {products.map((item) => (
          <div
            key={item.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '10px',
              padding: '16px',
              backgroundColor: item.reserved ? '#f0fdf4' : '#fff',
            }}
          >
            <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#2563eb' }}>
              SIZE {item.size}
            </span>
            <h3 style={{ margin: '4px 0 8px' }}>{item.name}</h3>
            <p style={{ margin: '4px 0', color: '#666', fontSize: '14px' }}>📍 {item.shop}</p>
            <p style={{ margin: '8px 0 16px', fontWeight: 'bold', fontSize: '18px' }}>₹{item.price}</p>

            {item.reserved ? (
              <div
                style={{
                  padding: '10px',
                  borderRadius: '6px',
                  backgroundColor: '#16a34a',
                  color: '#fff',
                  textAlign: 'center',
                  fontWeight: 'bold',
                }}
              >
                ✓ Held • Pickup PIN: #{item.pickupPin}
              </div>
            ) : (
              <button
                onClick={() => handleReserve(item.id)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: '#111827',
                  color: '#fff',
                  fontWeight: 'bold',
                }}
              >
                Hold for 24 Hours
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;