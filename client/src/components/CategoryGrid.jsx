const DEPARTMENTS = [
  {
    name: 'Men',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Women',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c784?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Kids',
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Shoes',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80',
  },
];

function CategoryGrid({ onSelectCategory }) {
  return (
    <section style={{ marginBottom: '40px' }}>
      <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#141e33', marginBottom: '16px' }}>
        Browse by Department
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '16px' }}>
        {DEPARTMENTS.map((dept) => (
          <div
            key={dept.name}
            onClick={() => onSelectCategory(dept.name)}
            style={{
              position: 'relative',
              height: '135px',
              borderRadius: '14px',
              overflow: 'hidden',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)',
            }}
          >
            <img
              src={dept.image}
              alt={dept.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(20, 30, 51, 0.42)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontWeight: '700',
                fontSize: '18px',
                letterSpacing: '0.3px',
              }}
            >
              {dept.name}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CategoryGrid;