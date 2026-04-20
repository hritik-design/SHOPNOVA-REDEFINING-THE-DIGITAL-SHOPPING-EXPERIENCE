import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getWishlist } from '../services/api';
import { useApp } from '../context/AppContext';

export default function Wishlist() {
  const { user } = useApp();
  const navigate = useNavigate();
  const [items, setItems]     = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate('/'); return; }
    getWishlist()
      .then(r => setItems(r.data))
      .finally(() => setLoading(false));
  }, [user, navigate]);

  return (
    <div className="page-fade">
      <div style={{ background: '#fff', padding: '20px 24px', borderBottom: '2px solid var(--border)', display: 'flex', alignItems: 'center', gap: 16, position: 'sticky', top: 60, zIndex: 90 }}>
        <button onClick={() => navigate(-1)} className="btn btn-ghost" style={{ padding: '8px 16px' }}>← Back</button>
        <h1 className="syne" style={{ fontSize: 24, fontWeight: 800, color: 'var(--nova-deep)' }}>♥ My Wishlist</h1>
        <span style={{ fontSize: 14, color: 'var(--muted)' }}>({items.length} items)</span>
      </div>

      <div style={{ padding: '24px' }}>
        {loading ? <div className="spinner" /> : items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: 80, opacity: .3, marginBottom: 20 }}>♥</div>
            <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--muted)', marginBottom: 12 }}>Your wishlist is empty</div>
            <button className="btn btn-primary" onClick={() => navigate('/products')}>Start Shopping</button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 16 }}>
            {items.map(p => <ProductCard key={p._id} product={p} onClick={() => navigate(`/products/${p._id}`)} />)}
          </div>
        )}
      </div>
    </div>
  );
}
