import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CategoryGrid from './components/CategoryGrid';
import FilterBar from './components/FilterBar';

function App() {
  // Navigation & Filter States
  const [activeTab, setActiveTab] = useState('home');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [sizeFilter, setSizeFilter] = useState('ALL');

  // Backend Data States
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

  const handleCategorySelect = (categoryName) => {
    setCategoryFilter(categoryName);
    setActiveTab('shop');
  };

  // Filter products based on search, department, and size
  const filteredProducts = products.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.shop.toLowerCase().includes(search.toLowerCase());
    const itemCategory = item.category || 'Men';
    const matchesCategory = categoryFilter === 'ALL' || itemCategory === categoryFilter;
    const matchesSize = sizeFilter === 'ALL' || item.size === sizeFilter;
    return matchesSearch && matchesCategory && matchesSize;
  });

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
        {/* Home Page View */}
        {activeTab === 'home' && (
          <>
            {/* Component 2: Home Hero Banner */}
            <HeroSection
              onExploreClick={() => {
                setCategoryFilter('ALL');
                setActiveTab('shop');
              }}
              onShopkeeperClick={() => setActiveTab('shopkeeper')}
            />

            {/* Component 3: Browse by Department Grid */}
            <CategoryGrid onSelectCategory={handleCategorySelect} />
          </>
        )}

        {/* Storefront View */}
        {activeTab === 'shop' && (
          <>
            {/* Component 4: Storefront Filter Bar */}
            <FilterBar
              search={search}
              setSearch={setSearch}
              categoryFilter={categoryFilter}
              setCategoryFilter={setCategoryFilter}
              sizeFilter={sizeFilter}
              setSizeFilter={setSizeFilter}
              resultCount={filteredProducts.length}
            />

            <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #ece7df' }}>
              <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>
                Showing <strong>{filteredProducts.length}</strong> filtered outfits — ready for <strong>ProductCard.jsx</strong> next!
              </p>
            </div>
          </>
        )}

        {/* Temporary Placeholder for My Holds & Shopkeeper Tabs */}
        {(activeTab === 'holds' || activeTab === 'shopkeeper') && (
          <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '12px', border: '1px solid #ece7df' }}>
            <p style={{ margin: 0, color: '#334155' }}>
              Viewing tab: <strong>{activeTab}</strong> (coming up right after the storefront cards!)
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;