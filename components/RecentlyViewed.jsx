import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const fmt = (n) => '₹' + n.toLocaleString('en-IN');

export default function RecentlyViewed() {
  const { recentlyViewed } = useApp();
  const navigate = useNavigate();

  if (recentlyViewed.length === 0) return null;

  return (
    <div style={{
      background: '#fff',
      borderTop: '1px solid var(--border)',
      padding: '20px 24px',
      marginTop: 8,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <span style={{ fontSize: 16 }}>🕐</span>
          <span className="syne" style={{ fontWeight: 800, fontSize: 16, color: 'var(--nova-deep)' }}>Recently Viewed</span>
        </div>
        <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 4 }}>
          {recentlyViewed.map(p => (
            <div key={p._id}
              onClick={() => navigate(`/products/${p._id}`)}
              style={{ flexShrink: 0, width: 130, cursor: 'pointer', background: 'var(--bg)', borderRadius: 10, overflow: 'hidden', transition: 'transform .2s, box-shadow .2s', border: '1px solid var(--border)' }}
              onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,.1)'; }}
              onMouseOut={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
              <img src={p.images?.[0]} alt={p.name} style={{ width: '100%', height: 100, objectFit: 'cover', background: '#f8fafc' }} />
              <div style={{ padding: '8px 10px' }}>
                <div style={{ fontSize: 12, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: 2 }}>{p.name}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--nova-orange)' }}>{fmt(p.price)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
