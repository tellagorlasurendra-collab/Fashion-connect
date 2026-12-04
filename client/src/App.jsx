import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';

function App() {
  // Navigation & Search States
  const [activeTab, setActiveTab] = useState('home');
  const [search, setSearch] = useState('');

  // Backend Data States (kept from Phase 1)
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', shop: '', size: 'M', price: '' });

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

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

  const handleReserve = async (id) => {
    const response = await fetch(`http://localhost:5000/api/products/${id}/reserve`, {
      method: 'POST',
    });
    const updated = await response.json();
    setProducts(products.map((p) => (p.id === id ? updated : p)));
  };

  // Count how many items are currently on hold for the Navbar badge
  const holdsCount = products.filter((p) => p.reserved).length;

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', backgroundColor: '#faf8f5', minHeight: '100vh' }}>
      {/* Component 1: Top Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        holdsCount={holdsCount}
        search={search}
        setSearch={setSearch}
      />

      <main style={{ maxWidth: '1120px', margin: '0 auto', padding: '32px 24px' }}>
        {/* Component 2: Home Hero Banner */}
        {activeTab === 'home' && (
          <HeroSection
            onExploreClick={() => setActiveTab('shop')}
            onShopkeeperClick={() => setActiveTab('shopkeeper')}
          />
        )}

        {/* Temporary Placeholder for Tabs We Are Building Next */}
        {activeTab !== 'home' && (
          <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '12px', border: '1px solid #ece7df' }}>
            <p style={{ margin: 0, color: '#334155' }}>
              Viewing tab: <strong>{activeTab}</strong> | Search: <strong>"{search}"</strong> | Loaded{' '}
              <strong>{products.length}</strong> items from backend.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;