import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getFlashSale } from '../services/api';

const fmt = (n) => '₹' + n.toLocaleString('en-IN');

function CountdownBlock({ label, value }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <div className="syne" style={{ background: 'rgba(255,255,255,.15)', backdropFilter: 'blur(10px)', borderRadius: 10, padding: '12px 18px', fontSize: 32, fontWeight: 800, color: '#fff', minWidth: 60, textAlign: 'center', boxShadow: '0 4px 12px rgba(0,0,0,.2)' }}>
        {String(value).padStart(2, '0')}
      </div>
      <span style={{ fontSize: 11, color: 'rgba(255,255,255,.7)', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>{label}</span>
    </div>
  );
}

export default function FlashSale() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    // Timer: ends at midnight
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(23, 59, 59, 999);
    setTimeLeft(Math.floor((midnight - now) / 1000));

    const tick = setInterval(() => setTimeLeft(t => Math.max(0, t - 1)), 1000);
    return () => clearInterval(tick);
  }, []);

  useEffect(() => {
    getFlashSale()
      .then(r => setProducts(r.data.products))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const h = Math.floor(timeLeft / 3600);
  const m = Math.floor((timeLeft % 3600) / 60);
  const s = timeLeft % 60;

  return (
    <div className="page-fade">
      {/* Hero Banner */}
      <div style={{ background: 'linear-gradient(135deg, #dc2626 0%, #7c3aed 50%, #1e1b4b 100%)', padding: '60px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Animated circles */}
        <div style={{ position: 'absolute', top: -60, left: -60, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,.05)', animation: 'float 6s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', bottom: -40, right: -40, width: 150, height: 150, borderRadius: '50%', background: 'rgba(255,255,255,.05)', animation: 'float 4s ease-in-out infinite reverse' }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,.15)', borderRadius: 30, padding: '6px 18px', marginBottom: 16 }}>
            <span style={{ fontSize: 16, animation: 'pulse 1s infinite' }}>⚡</span>
            <span style={{ color: '#fde68a', fontWeight: 700, fontSize: 13, letterSpacing: 1 }}>FLASH SALE — TODAY ONLY</span>
          </div>
          <h1 className="syne" style={{ fontSize: 52, fontWeight: 900, color: '#fff', lineHeight: 1, marginBottom: 8 }}>
            Up to <span style={{ color: '#fde68a' }}>70% OFF</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,.8)', fontSize: 18, marginBottom: 32 }}>
            Grab the best deals before they're gone! Minimum 30% discount on all items.
          </p>

          {/* Countdown */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 16, alignItems: 'center' }}>
            <span style={{ color: 'rgba(255,255,255,.7)', fontSize: 14, fontWeight: 600 }}>Ends in:</span>
            <CountdownBlock label="Hours" value={h} />
            <span style={{ color: '#fde68a', fontSize: 28, fontWeight: 800 }}>:</span>
            <CountdownBlock label="Mins" value={m} />
            <span style={{ color: '#fde68a', fontSize: 28, fontWeight: 800 }}>:</span>
            <CountdownBlock label="Secs" value={s} />
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ background: '#fff', padding: '16px 24px', display: 'flex', gap: 32, justifyContent: 'center', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
        {[
          ['⚡', `${products.length}+`, 'Flash Deals'],
          ['🏷️', '30–70%', 'Discount Range'],
          ['🚚', 'Free', 'On Orders ₹499+'],
          ['🔒', '100%', 'Secure Checkout'],
        ].map(([icon, val, label]) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 20 }}>{icon}</div>
            <div className="syne" style={{ fontSize: 20, fontWeight: 800, color: 'var(--nova-red)' }}>{val}</div>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Products Grid */}
      <div style={{ padding: '32px 24px', maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 className="syne" style={{ fontSize: 24, fontWeight: 800, color: 'var(--nova-deep)' }}>
            🔥 Flash Sale Products
          </h2>
          <div style={{ fontSize: 14, color: 'var(--muted)' }}>{products.length} items on sale</div>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}><div className="spinner" /></div>
        ) : products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 24px', color: 'var(--muted)' }}>
            <div style={{ fontSize: 60, marginBottom: 16 }}>⚡</div>
            <div style={{ fontSize: 18, fontWeight: 600 }}>Flash Sale coming soon!</div>
            <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => navigate('/products')}>Browse All Products</button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
            {products.map(p => (
              <ProductCard key={p._id} product={p} onClick={() => navigate(`/products/${p._id}`)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
