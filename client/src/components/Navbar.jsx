function Navbar({ activeTab, setActiveTab, holdsCount, search, setSearch }) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Explore Nearby' },
    { id: 'holds', label: 'My Holds', badge: holdsCount },
    { id: 'shopkeeper', label: 'Shopkeeper Portal' },
  ];

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    if (activeTab !== 'shop') {
      setActiveTab('shop');
    }
  };

  return (
    <header
      style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #ece7df',
        position: 'sticky',
        top: 0,
        zIndex: 30,
      }}
    >
      <div
        style={{
          maxWidth: '1120px',
          margin: '0 auto',
          padding: '14px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          flexWrap: 'wrap',
        }}
      >
        {/* 1. Brand Logo */}
        <div
          onClick={() => setActiveTab('home')}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
        >
          <span
            style={{
              backgroundColor: '#141e33',
              color: '#df6c4f',
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              display: 'grid',
              placeItems: 'center',
              fontWeight: 'bold',
              fontSize: '16px',
            }}
          >
            📍
          </span>
          <span style={{ fontWeight: '800', fontSize: '20px', color: '#141e33', letterSpacing: '-0.4px' }}>
            Fashion<span style={{ color: '#df6c4f' }}>Connect</span>
          </span>
        </div>

        {/* 2. Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: isActive ? '700' : '500',
                  color: isActive ? '#df6c4f' : '#334155',
                  padding: '6px 2px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <span
                    style={{
                      backgroundColor: '#df6c4f',
                      color: '#fff',
                      fontSize: '11px',
                      fontWeight: 'bold',
                      padding: '1px 7px',
                      borderRadius: '999px',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* 3. Live Search Input */}
        <input
          type="text"
          placeholder="🔍 Search outfits or shops..."
          value={search}
          onChange={handleSearchChange}
          style={{
            padding: '8px 14px',
            borderRadius: '10px',
            border: '1px solid #e2dcd3',
            backgroundColor: '#f8f6f2',
            fontSize: '13px',
            width: '210px',
            outline: 'none',
          }}
        />
      </div>
    </header>
  );
}

export default Navbar;