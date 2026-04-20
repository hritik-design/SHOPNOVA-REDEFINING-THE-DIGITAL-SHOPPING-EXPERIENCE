import { useState } from 'react';
import { validateCoupon } from '../services/api';

const fmt = (n) => '₹' + n.toLocaleString('en-IN');

export default function CouponBox({ orderTotal, onApply, appliedCoupon, onRemove }) {
  const [code, setCode]     = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState('');
  const [show, setShow]     = useState(false);

  const available = [
    { code: 'NOVA10',  label: '10% off above ₹500' },
    { code: 'SAVE20',  label: '20% off above ₹1000' },
    { code: 'FLAT100', label: '₹100 off above ₹500' },
    { code: 'FLAT500', label: '₹500 off above ₹3000' },
    { code: 'FIRST50', label: '50% off above ₹2000' },
    { code: 'NOVA25',  label: '25% off above ₹1500' },
  ];

  const handleApply = async () => {
    if (!code.trim()) return setError('Enter a coupon code');
    setLoading(true);
    setError('');
    try {
      const { data } = await validateCoupon(code.trim(), orderTotal);
      onApply(data);
      setCode('');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid coupon');
    } finally {
      setLoading(false);
    }
  };

  if (appliedCoupon) {
    return (
      <div style={{ background: '#f0fdf4', border: '1.5px solid var(--nova-green)', borderRadius: 10, padding: '14px 16px', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--nova-green)' }}>🎟️ {appliedCoupon.code} Applied!</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 2 }}>{appliedCoupon.description}</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--nova-green)', marginTop: 4 }}>You save {fmt(appliedCoupon.discountAmount)}</div>
          </div>
          <button onClick={onRemove} style={{ background: 'none', border: 'none', color: 'var(--nova-red)', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>Remove</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={code}
          onChange={e => { setCode(e.target.value.toUpperCase()); setError(''); }}
          onKeyDown={e => e.key === 'Enter' && handleApply()}
          placeholder="Enter coupon code"
          style={{ flex: 1, padding: '10px 14px', border: error ? '1.5px solid var(--nova-red)' : '1.5px solid var(--border)', borderRadius: 8, fontFamily: 'inherit', fontSize: 14, outline: 'none', letterSpacing: 1, fontWeight: 600, textTransform: 'uppercase' }}
        />
        <button onClick={handleApply} disabled={loading} className="btn btn-outline" style={{ padding: '10px 18px', whiteSpace: 'nowrap', fontSize: 14 }}>
          {loading ? '...' : 'Apply'}
        </button>
      </div>
      {error && <div style={{ color: 'var(--nova-red)', fontSize: 12, marginTop: 6, fontWeight: 500 }}>{error}</div>}

      <button onClick={() => setShow(s => !s)} style={{ background: 'none', border: 'none', color: 'var(--nova-blue)', fontSize: 12, fontWeight: 600, cursor: 'pointer', marginTop: 8, padding: 0 }}>
        {show ? '▲ Hide' : '▼ View'} available coupons
      </button>

      {show && (
        <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {available.map(c => (
            <div key={c.code}
              onClick={() => { setCode(c.code); setError(''); setShow(false); }}
              style={{ background: 'var(--bg)', border: '1.5px dashed var(--nova-blue)', borderRadius: 8, padding: '8px 12px', cursor: 'pointer', transition: 'all .2s' }}
              onMouseOver={e => e.currentTarget.style.background = '#dbeafe'}
              onMouseOut={e => e.currentTarget.style.background = 'var(--bg)'}>
              <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--nova-blue)', letterSpacing: 0.5 }}>{c.code}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{c.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
