import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const fmt = (n) => '₹' + n.toLocaleString('en-IN');

export default function CompareDrawer() {
  const { compareList, removeFromCompare, clearCompare } = useApp();
  const navigate = useNavigate();

  if (compareList.length === 0) return null;

  const specs = ['price', 'mrp', 'rating', 'stock', 'brand', 'category'];
  const specLabels = { price: 'Price', mrp: 'MRP', rating: 'Rating ⭐', stock: 'Stock', brand: 'Brand', category: 'Category' };

  const fmtSpec = (key, val) => {
    if (key === 'price' || key === 'mrp') return fmt(val);
    if (key === 'rating') return `${val?.toFixed(1)} / 5`;
    if (key === 'stock') return `${val} units`;
    return val;
  };

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 995,
      background: '#fff', borderTop: '2px solid var(--nova-blue)',
      boxShadow: '0 -8px 32px rgba(0,0,0,.15)',
      padding: '0',
      animation: 'slideUp .3s ease',
    }}>
      {/* Header */}
      <div style={{ background: 'var(--nova-deep)', color: '#fff', padding: '10px 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ fontWeight: 800, fontSize: 15, fontFamily: 'Syne, sans-serif' }}>⚖️ Compare Products ({compareList.length}/3)</span>
        <button onClick={clearCompare} style={{ marginLeft: 'auto', background: 'rgba(255,255,255,.15)', border: 'none', color: '#fff', cursor: 'pointer', padding: '6px 14px', borderRadius: 6, fontSize: 12, fontWeight: 700 }}>Clear All</button>
      </div>

      {/* Compare Table */}
      <div style={{ overflowX: 'auto', maxHeight: 360 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
          <thead>
            <tr style={{ background: 'var(--bg)' }}>
              <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: 13, color: 'var(--muted)', fontWeight: 600, width: 120 }}>Attribute</th>
              {compareList.map(p => (
                <th key={p._id} style={{ padding: '12px 16px', textAlign: 'center', minWidth: 180 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                    <img src={p.images?.[0]} alt={p.name} style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 8, background: '#f8fafc' }} />
                    <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.3, maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{p.name}</div>
                    <button onClick={() => removeFromCompare(p._id)} style={{ background: 'none', border: 'none', color: 'var(--nova-red)', cursor: 'pointer', fontSize: 11 }}>✕ Remove</button>
                  </div>
                </th>
              ))}
              {/* Empty slots */}
              {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                <th key={`empty-${i}`} style={{ padding: '12px 16px', textAlign: 'center', minWidth: 180 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, border: '2px dashed var(--border)', borderRadius: 10, padding: 16, height: 100, color: 'var(--muted)', cursor: 'pointer' }}
                    onClick={() => navigate('/products')}>
                    <span style={{ fontSize: 28 }}>+</span>
                    <span style={{ fontSize: 12 }}>Add product</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {specs.map((spec, si) => (
              <tr key={spec} style={{ background: si % 2 === 0 ? '#fff' : 'var(--bg)' }}>
                <td style={{ padding: '10px 16px', fontSize: 13, fontWeight: 600, color: 'var(--muted)' }}>{specLabels[spec]}</td>
                {compareList.map(p => {
                  const vals = compareList.map(q => q[spec]);
                  const isBest = (spec === 'rating' && p[spec] === Math.max(...vals.map(Number)))
                    || (spec === 'price' && p[spec] === Math.min(...vals.map(Number)));
                  return (
                    <td key={p._id} style={{ padding: '10px 16px', textAlign: 'center', fontSize: 14, fontWeight: spec === 'price' ? 700 : 400, color: spec === 'price' ? 'var(--nova-orange)' : isBest ? 'var(--nova-green)' : 'var(--text)' }}>
                      {fmtSpec(spec, p[spec]) || '—'}
                      {isBest && <span style={{ fontSize: 11, marginLeft: 4, color: 'var(--nova-green)', fontWeight: 700 }}>✓ Best</span>}
                    </td>
                  );
                })}
                {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                  <td key={i} style={{ padding: '10px 16px', textAlign: 'center', color: 'var(--border)' }}>—</td>
                ))}
              </tr>
            ))}
            {/* Actions row */}
            <tr>
              <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600, color: 'var(--muted)' }}>Action</td>
              {compareList.map(p => (
                <td key={p._id} style={{ padding: '12px 16px', textAlign: 'center' }}>
                  <button className="btn btn-primary" style={{ fontSize: 12, padding: '8px 16px' }}
                    onClick={() => navigate(`/products/${p._id}`)}>View Details</button>
                </td>
              ))}
              {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                <td key={i}></td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
