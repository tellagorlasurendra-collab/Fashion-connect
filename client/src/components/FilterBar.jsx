const DEPARTMENTS = ['ALL', 'Men', 'Women', 'Kids', 'Shoes', 'Accessories'];
const SIZES = ['ALL', 'S', 'M', 'L', 'XL', '32'];

function FilterBar({
  search,
  setSearch,
  categoryFilter,
  setCategoryFilter,
  sizeFilter,
  setSizeFilter,
  resultCount,
}) {
  return (
    <div style={{ marginBottom: '24px' }}>
      {/* Header & Outfit Count */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
          marginBottom: '14px',
        }}
      >
        <h2 style={{ margin: 0, fontSize: '22px', fontWeight: '800', color: '#141e33' }}>
          Explore Nearby Boutiques
        </h2>
        <span style={{ fontSize: '13px', fontWeight: '600', color: '#64748b' }}>
          {resultCount} {resultCount === 1 ? 'outfit' : 'outfits'} available
        </span>
      </div>

      {/* Department Filter Pills */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
        {DEPARTMENTS.map((dept) => {
          const isActive = categoryFilter === dept;
          return (
            <button
              key={dept}
              onClick={() => setCategoryFilter(dept)}
              style={{
                padding: '7px 16px',
                borderRadius: '999px',
                border: isActive ? '1px solid #df6c4f' : '1px solid #e2dcd3',
                backgroundColor: isActive ? '#df6c4f' : '#ffffff',
                color: isActive ? '#ffffff' : '#334155',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              {dept === 'ALL' ? 'All Departments' : dept}
            </button>
          );
        })}
      </div>

      {/* Search Box & Size Filter Buttons */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          type="text"
          placeholder="🔍 Filter by outfit or shop locality..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: '1',
            minWidth: '220px',
            padding: '9px 14px',
            borderRadius: '10px',
            border: '1px solid #e2dcd3',
            backgroundColor: '#ffffff',
            fontSize: '13px',
            outline: 'none',
          }}
        />

        {SIZES.map((sz) => {
          const isActive = sizeFilter === sz;
          return (
            <button
              key={sz}
              onClick={() => setSizeFilter(sz)}
              style={{
                padding: '8px 13px',
                borderRadius: '10px',
                border: isActive ? '1px solid #141e33' : '1px solid #e2dcd3',
                backgroundColor: isActive ? '#141e33' : '#ffffff',
                color: isActive ? '#ffffff' : '#334155',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              {sz === 'ALL' ? 'All Sizes' : `Size ${sz}`}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default FilterBar;