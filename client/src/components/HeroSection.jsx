function HeroSection({ onExploreClick, onShopkeeperClick }) {
  return (
    <section
      style={{
        backgroundColor: '#141e33',
        borderRadius: '18px',
        overflow: 'hidden',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        alignItems: 'center',
        marginBottom: '36px',
        boxShadow: '0 10px 25px rgba(20, 30, 51, 0.12)',
      }}
    >
      {/* Left Text & Buttons Column */}
      <div style={{ padding: '44px 40px', color: '#ffffff' }}>
        <span
          style={{
            backgroundColor: 'rgba(223, 108, 79, 0.2)',
            color: '#f3c6b8',
            padding: '5px 12px',
            borderRadius: '999px',
            fontSize: '12px',
            fontWeight: '700',
            letterSpacing: '0.5px',
          }}
        >
          HYPERLOCAL RESERVE & TRY
        </span>

        <h1 style={{ fontSize: '36px', fontWeight: '800', margin: '16px 0 10px', lineHeight: '1.15' }}>
          Discover Local Boutique Stock.
        </h1>

        <p style={{ fontSize: '19px', color: '#f3c6b8', fontWeight: '500', margin: '0 0 26px' }}>
          Try Before You Buy.
        </p>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button
            onClick={onExploreClick}
            style={{
              backgroundColor: '#df6c4f',
              color: '#ffffff',
              border: 'none',
              padding: '12px 22px',
              borderRadius: '10px',
              fontWeight: '700',
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            Explore Nearby Stores
          </button>

          <button
            onClick={onShopkeeperClick}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              padding: '12px 18px',
              borderRadius: '10px',
              fontWeight: '600',
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            🏪 List Your Shop
          </button>
        </div>
      </div>

      {/* Right Image Column */}
      <div style={{ height: '100%', minHeight: '260px' }}>
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80"
          alt="Local boutique shopping"
          style={{ width: '100%', height: '100%', maxHeight: '320px', objectFit: 'cover', display: 'block' }}
        />
      </div>
    </section>
  );
}

export default HeroSection;