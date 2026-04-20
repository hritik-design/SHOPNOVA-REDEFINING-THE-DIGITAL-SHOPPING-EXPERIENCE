import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getBrands } from '../services/api';

const catColors = {
  Electronics: '#dbeafe', Computers: '#e0f2fe', Fashion: '#fce7f3',
  Footwear: '#dcfce7', Kitchen: '#fef3c7', Sports: '#ede9fe',
  Books: '#fff7ed', Beauty: '#fdf2f8', 'Home Decor': '#f0fdf4',
  Toys: '#fef9c3', Grocery: '#f0fdf4', Automotive: '#f1f5f9',
};

const catIcons = {
  Electronics: '📱', Computers: '💻', Fashion: '👗',
  Footwear: '👟', Kitchen: '🍳', Sports: '🏋️',
  Books: '📚', Beauty: '💄', 'Home Decor': '🏠',
  Toys: '🧸', Grocery: '🛒', Automotive: '🚗',
};

export default function Brands() {
  const navigate = useNavigate();
  const [brands, setBrands]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [filterCat, setFilterCat] = useState('');

  useEffect(() => {
    getBrands()
      .then(r => setBrands(r.data))
      .catch(() => setBrands([]))
      .finally(() => setLoading(false));
  }, []);

  const categories = [...new Set(brands.map(b => b.category))].sort();

  const filtered = brands.filter(b => {
    const matchSearch = !search || b.brand.toLowerCase().includes(search.toLowerCase());
    const matchCat    = !filterCat || b.category === filterCat;
    return matchSearch && matchCat;
  });

  return (
    <div className="page-fade">
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, var(--nova-deep), #1e40af)', padding: '50px 24px', textAlign: 'center' }}>
        <h1 className="syne" style={{ fontSize: 42, fontWeight: 900, color: '#fff', marginBottom: 8 }}>
          🏷️ Shop by Brand
        </h1>
        <p style={{ color: '#a5b4fc', fontSize: 16, marginBottom: 24 }}>
          {brands.length}+ brands across 12 categories
        </p>
        <div style={{ maxWidth: 500, margin: '0 auto', display: 'flex', gap: 8 }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search brands..."
            style={{ flex: 1, padding: '12px 18px', borderRadius: 10, border: 'none', fontSize: 15, outline: 'none', fontFamily: 'inherit' }}
          />
        </div>
      </div>

      {/* Category Filter */}
      <div style={{ background: '#fff', padding: '16px 24px', borderBottom: '1px solid var(--border)', overflowX: 'auto' }}>
        <div style={{ display: 'flex', gap: 8, minWidth: 'max-content' }}>
          <button onClick={() => setFilterCat('')}
            className={`btn ${!filterCat ? 'btn-primary' : 'btn-ghost'}`}
            style={{ padding: '8px 18px', fontSize: 13 }}>All</button>
          {categories.map(c => (
            <button key={c} onClick={() => setFilterCat(c === filterCat ? '' : c)}
              className={`btn ${filterCat === c ? 'btn-primary' : 'btn-ghost'}`}
              style={{ padding: '8px 18px', fontSize: 13, whiteSpace: 'nowrap' }}>
              {catIcons[c]} {c}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '32px 24px', maxWidth: 1300, margin: '0 auto' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}><div className="spinner" /></div>
        ) : (
          <>
            <div style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 20 }}>
              {filtered.length} brands{filterCat ? ` in ${filterCat}` : ''}{search ? ` matching "${search}"` : ''}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 14 }}>
              {filtered.map(b => (
                <div key={b.brand}
                  onClick={() => navigate(`/products?brand=${encodeURIComponent(b.brand)}`)}
                  style={{ background: catColors[b.category] || '#f8fafc', borderRadius: 12, padding: '20px 16px', cursor: 'pointer', transition: 'transform .2s, box-shadow .2s', border: '1.5px solid transparent' }}
                  onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,.1)'; e.currentTarget.style.borderColor = 'var(--nova-blue)'; }}
                  onMouseOut={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; e.currentTarget.style.borderColor = 'transparent'; }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{catIcons[b.category] || '🛍️'}</div>
                  <div style={{ fontWeight: 800, fontSize: 14, color: 'var(--nova-deep)', marginBottom: 4, fontFamily: 'Syne, sans-serif' }}>{b.brand}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{b.count} {b.count === 1 ? 'product' : 'products'}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{b.category}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
