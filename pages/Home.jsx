import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/api';

const fmt = (n) => '₹' + n.toLocaleString('en-IN');

function HeroTimer() {
  const [secs, setSecs] = useState(21 * 3600 + 47 * 60 + 23);
  useEffect(() => {
    const id = setInterval(() => setSecs(s => s > 0 ? s - 1 : 0), 1000);
    return () => clearInterval(id);
  }, []);
  const h = String(Math.floor(secs / 3600)).padStart(2, '0');
  const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
  const s = String(secs % 60).padStart(2, '0');
  return (
    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
      {[h, m, s].map((v, i) => (
        <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="syne" style={{ background: 'var(--nova-deep)', color: '#fff', borderRadius: 6, padding: '4px 10px', fontSize: 20, fontWeight: 700, minWidth: 44, textAlign: 'center' }}>{v}</span>
          {i < 2 && <span style={{ color: 'var(--nova-orange)', fontWeight: 800, fontSize: 20 }}>:</span>}
        </span>
      ))}
    </div>
  );
}

const cats = [
  { icon: '📱', label: 'Electronics',  color: '#dbeafe' },
  { icon: '👗', label: 'Fashion',      color: '#fce7f3' },
  { icon: '👟', label: 'Footwear',     color: '#dcfce7' },
  { icon: '🍳', label: 'Kitchen',      color: '#fef3c7' },
  { icon: '🏋️', label: 'Sports',       color: '#ede9fe' },
  { icon: '💻', label: 'Computers',    color: '#e0f2fe' },
  { icon: '📚', label: 'Books',        color: '#fff7ed' },
  { icon: '💄', label: 'Beauty',       color: '#fdf2f8' },
  { icon: '🏠', label: 'Home Decor',   color: '#f0fdf4' },
  { icon: '🧸', label: 'Toys',         color: '#fef9c3' },
  { icon: '🛒', label: 'Grocery',      color: '#ecfdf5' },
  { icon: '🚗', label: 'Automotive',   color: '#f1f5f9' },
];

const topBrands = [
  { name: 'Apple',    emoji: '🍎' }, { name: 'Samsung',  emoji: '📱' },
  { name: 'Nike',     emoji: '👟' }, { name: 'Adidas',   emoji: '🏃' },
  { name: 'Sony',     emoji: '🎵' }, { name: 'JBL',      emoji: '🔊' },
  { name: 'Levi\'s',  emoji: '👖' }, { name: 'LEGO',     emoji: '🧱' },
  { name: 'Xiaomi',   emoji: '📡' }, { name: 'Dell',     emoji: '💻' },
  { name: 'Philips',  emoji: '💡' }, { name: 'Boat',     emoji: '🎧' },
];

export default function Home() {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [deals, setDeals]       = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    Promise.all([
      getProducts({ featured: true, limit: 8 }),
      getProducts({ sortBy: 'discount', order: 'desc', limit: 8 }),
      getProducts({ sortBy: 'createdAt', order: 'desc', limit: 8 }),
    ]).then(([f, d, n]) => {
      setFeatured(f.data.products);
      setDeals(d.data.products);
      setNewArrivals(n.data.products);
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-fade">

      {/* ── Hero ── */}
      <div style={{ display: 'flex', gap: 12, padding: '16px 24px' }}>
        <div onClick={() => navigate('/products')}
          style={{ flex: 1, borderRadius: 14, overflow: 'hidden', position: 'relative', height: 320, cursor: 'pointer', background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e40af 100%)', display: 'flex', alignItems: 'center', padding: '40px 48px', transition: 'transform .3s' }}
          onMouseOver={e => e.currentTarget.style.transform = 'scale(1.01)'}
          onMouseOut={e => e.currentTarget.style.transform = ''}>
          {/* Decorative circles */}
          <div style={{ position: 'absolute', top: -40, right: -40, width: 220, height: 220, borderRadius: '50%', background: 'rgba(255,255,255,.05)' }} />
          <div style={{ position: 'absolute', bottom: -60, right: 80, width: 160, height: 160, borderRadius: '50%', background: 'rgba(249,115,22,.1)' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <span style={{ background: 'var(--nova-orange)', color: '#fff', display: 'inline-block', padding: '5px 14px', borderRadius: 20, fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14 }}>🔥 Mega Sale 2026</span>
            <h1 className="syne" style={{ fontSize: 42, fontWeight: 900, color: '#fff', lineHeight: 1.1, marginBottom: 10 }}>Up to 70% Off<br />Top Brands</h1>
            <p style={{ color: '#a5b4fc', fontSize: 15, marginBottom: 22 }}>750+ products across 12 categories</p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-primary btn-lg" onClick={() => navigate('/products')}>Shop Now →</button>
              <button className="btn" style={{ background: 'rgba(255,255,255,.1)', color: '#fff', border: 'none', fontSize: 15 }} onClick={() => navigate('/flash-sale')}>⚡ Flash Sale</button>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 280 }}>
          {[
            { label: '⚡ Flash Sale', sub: 'Up to 70% OFF today', bg: 'linear-gradient(135deg,#fee2e2,#fecaca)', path: '/flash-sale', col: '#dc2626' },
            { label: '🏷️ Shop by Brand', sub: '80+ brands available', bg: 'linear-gradient(135deg,#dcfce7,#bbf7d0)', path: '/brands', col: '#166534' },
          ].map(b => (
            <div key={b.label} onClick={() => navigate(b.path)}
              style={{ borderRadius: 12, padding: '20px 24px', height: 148, cursor: 'pointer', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: b.bg, transition: 'transform .2s', border: '2px solid transparent' }}
              onMouseOver={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.borderColor = b.col; }}
              onMouseOut={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = 'transparent'; }}>
              <div className="syne" style={{ fontWeight: 800, fontSize: 18, color: b.col }}>{b.label}</div>
              <small style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>{b.sub}</small>
            </div>
          ))}
        </div>
      </div>

      {/* ── Categories ── */}
      <div style={{ padding: '0 24px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 className="syne" style={{ fontSize: 18, fontWeight: 800, color: 'var(--nova-deep)' }}>Shop by Category</h2>
          <button className="btn btn-ghost" style={{ fontSize: 13 }} onClick={() => navigate('/products')}>All →</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: 10 }}>
          {cats.map(c => (
            <div key={c.label} onClick={() => navigate(`/products?category=${c.label}`)}
              style={{ background: c.color, borderRadius: 12, padding: '14px 10px', textAlign: 'center', cursor: 'pointer', transition: 'transform .2s, box-shadow .2s', boxShadow: 'var(--shadow-sm)', border: '1.5px solid transparent' }}
              onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,.12)'; }}
              onMouseOut={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}>
              <div style={{ fontSize: 26, marginBottom: 6 }}>{c.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--nova-deep)', lineHeight: 1.2 }}>{c.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Flash Sale Strip ── */}
      <div style={{ background: 'linear-gradient(90deg, #dc2626, #7c3aed)', margin: '0 24px 8px', borderRadius: 12, padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer' }}
        onClick={() => navigate('/flash-sale')}>
        <span style={{ fontSize: 24, animation: 'pulse 1s infinite' }}>⚡</span>
        <div className="syne" style={{ fontWeight: 800, fontSize: 18, color: '#fff', whiteSpace: 'nowrap' }}>Flash Sale</div>
        <span style={{ color: 'rgba(255,255,255,.8)', fontSize: 13 }}>Ends in:</span>
        <HeroTimer />
        <button className="btn" style={{ background: '#fff', color: 'var(--nova-red)', marginLeft: 'auto', fontWeight: 800, fontSize: 13 }}>
          See All Deals →
        </button>
      </div>

      {/* ── Deal Products ── */}
      <div style={{ padding: '16px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 className="syne" style={{ fontSize: 18, fontWeight: 800, color: 'var(--nova-deep)' }}>🔥 Best Deals</h2>
          <button className="btn btn-ghost" style={{ fontSize: 13 }} onClick={() => navigate('/products?sortBy=discount')}>More Deals →</button>
        </div>
        {loading ? <div className="spinner" /> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }}>
            {deals.map(p => <ProductCard key={p._id} product={p} onClick={() => navigate(`/products/${p._id}`)} />)}
          </div>
        )}
      </div>

      {/* ── Featured ── */}
      <div style={{ padding: '0 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 className="syne" style={{ fontSize: 18, fontWeight: 800, color: 'var(--nova-deep)' }}>⭐ Featured Products</h2>
          <button className="btn btn-ghost" style={{ fontSize: 13 }} onClick={() => navigate('/products')}>View All →</button>
        </div>
        {loading ? <div className="spinner" /> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }}>
            {featured.map(p => <ProductCard key={p._id} product={p} onClick={() => navigate(`/products/${p._id}`)} />)}
          </div>
        )}
      </div>

      {/* ── Top Brands ── */}
      <div style={{ padding: '32px 24px 8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 className="syne" style={{ fontSize: 18, fontWeight: 800, color: 'var(--nova-deep)' }}>🏷️ Top Brands</h2>
          <button className="btn btn-ghost" style={{ fontSize: 13 }} onClick={() => navigate('/brands')}>All Brands →</button>
        </div>
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4, scrollbarWidth: 'none' }}>
          {topBrands.map(b => (
            <div key={b.name} onClick={() => navigate(`/products?brand=${encodeURIComponent(b.name)}`)}
              style={{ flexShrink: 0, background: '#fff', borderRadius: 12, padding: '14px 20px', cursor: 'pointer', border: '1.5px solid var(--border)', transition: 'all .2s', textAlign: 'center', minWidth: 100 }}
              onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--nova-blue)'; e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 6px 16px rgba(37,99,235,.1)'; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{b.emoji}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--nova-deep)' }}>{b.name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── New Arrivals ── */}
      <div style={{ padding: '24px 24px 28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 className="syne" style={{ fontSize: 18, fontWeight: 800, color: 'var(--nova-deep)' }}>🆕 New Arrivals</h2>
          <button className="btn btn-ghost" style={{ fontSize: 13 }} onClick={() => navigate('/products?sortBy=createdAt')}>See More →</button>
        </div>
        {loading ? <div className="spinner" /> : (
          <div style={{ display: 'flex', gap: 14, overflowX: 'auto', paddingBottom: 4, scrollbarWidth: 'none' }}>
            {newArrivals.map(p => (
              <div key={p._id} style={{ flexShrink: 0, width: 180 }}>
                <ProductCard product={p} onClick={() => navigate(`/products/${p._id}`)} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Trust badges ── */}
      <div style={{ background: 'var(--nova-deep)', margin: '0 24px 24px', borderRadius: 14, padding: '28px 32px', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, textAlign: 'center' }}>
        {[
          ['🚚', 'Free Delivery', 'On orders above ₹499'],
          ['🔄', 'Easy Returns', '7-day hassle-free returns'],
          ['🔒', 'Secure Payments', '100% safe & encrypted'],
          ['🎁', 'Genuine Products', '100% authentic guaranteed'],
        ].map(([icon, title, sub]) => (
          <div key={title}>
            <div style={{ fontSize: 30, marginBottom: 8 }}>{icon}</div>
            <div className="syne" style={{ color: '#fff', fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{title}</div>
            <div style={{ color: '#a5b4fc', fontSize: 12 }}>{sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
