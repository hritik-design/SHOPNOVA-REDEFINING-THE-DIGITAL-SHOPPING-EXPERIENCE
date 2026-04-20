import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyOrders } from '../services/api';
import { useApp } from '../context/AppContext';

const fmt = (n) => '₹' + n.toLocaleString('en-IN');

const STATUS_COLORS = {
  processing:       '#f97316',
  confirmed:        '#2563eb',
  shipped:          '#7c3aed',
  out_for_delivery: '#0891b2',
  delivered:        '#16a34a',
  cancelled:        '#dc2626',
};

export default function Orders() {
  const { user } = useApp();
  const navigate = useNavigate();
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate('/'); return; }
    getMyOrders()
      .then(r => setOrders(r.data))
      .finally(() => setLoading(false));
  }, [user, navigate]);

  return (
    <div className="page-fade">
      <div style={{ background: '#fff', padding: '20px 24px', borderBottom: '2px solid var(--border)', display: 'flex', alignItems: 'center', gap: 16, position: 'sticky', top: 60, zIndex: 90 }}>
        <button onClick={() => navigate(-1)} className="btn btn-ghost" style={{ padding: '8px 16px' }}>← Back</button>
        <h1 className="syne" style={{ fontSize: 24, fontWeight: 800, color: 'var(--nova-deep)' }}>📦 My Orders</h1>
      </div>

      <div style={{ padding: 24 }}>
        {loading ? <div className="spinner" /> : orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: 80, opacity: .3, marginBottom: 20 }}>📦</div>
            <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--muted)', marginBottom: 12 }}>No orders yet</div>
            <button className="btn btn-primary" onClick={() => navigate('/')}>Start Shopping</button>
          </div>
        ) : (
          orders.map(order => (
            <div key={order._id} style={{ background: '#fff', borderRadius: 12, padding: 24, marginBottom: 20, border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 20, paddingBottom: 20, borderBottom: '2px solid var(--border)', flexWrap: 'wrap', gap: 12 }}>
                <div><div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 4 }}>ORDER PLACED</div><div style={{ fontSize: 14, fontWeight: 600 }}>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</div></div>
                <div><div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 4 }}>TOTAL</div><div style={{ fontSize: 14, fontWeight: 600 }}>{fmt(order.totalPrice)}</div></div>
                <div><div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 4 }}>ORDER ID</div><div style={{ fontSize: 13, fontWeight: 600, fontFamily: 'monospace' }}>{order._id.slice(-10).toUpperCase()}</div></div>
                <div style={{ background: STATUS_COLORS[order.orderStatus] || '#94a3b8', color: '#fff', padding: '6px 16px', borderRadius: 20, fontSize: 13, fontWeight: 600, textTransform: 'uppercase', alignSelf: 'flex-start' }}>{order.orderStatus.replace('_', ' ')}</div>
              </div>

              {order.items.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
                  <img src={item.image || 'https://via.placeholder.com/100'} alt={item.name} style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 8, background: '#f8fafc', flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{item.name}</div>
                    <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 8 }}>Qty: {item.quantity}</div>
                    <div className="syne" style={{ fontSize: 18, fontWeight: 700, color: 'var(--nova-orange)' }}>{fmt(item.price * item.quantity)}</div>
                  </div>
                </div>
              ))}

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button className="btn btn-outline" style={{ padding: '8px 16px' }}>📍 Track Package</button>
                <button className="btn btn-primary" style={{ padding: '8px 16px' }}>🔄 Buy Again</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
