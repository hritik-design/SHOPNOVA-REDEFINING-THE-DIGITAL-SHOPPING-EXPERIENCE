import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const fmt = (n) => '₹' + n.toLocaleString('en-IN');

export default function CartDrawer({ open, onClose }) {
  const { cart, removeFromCart, updateQty, cartTotal, clearCart, showToast } = useApp();

  const shipping = cartTotal > 499 ? 0 : 49;
  const tax      = Math.round(cartTotal * 0.18);
  const total    = cartTotal + shipping + tax;

  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!cart.length) return;
    onClose();
    navigate('/checkout');
  };

  return (
    <>
      {open && <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.55)', backdropFilter: 'blur(4px)', zIndex: 998, animation: 'fadeIn .3s' }} />}
      <div style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: '100%', maxWidth: 440, background: '#fff', boxShadow: '-4px 0 24px rgba(0,0,0,.2)', transform: open ? 'translateX(0)' : 'translateX(100%)', transition: 'transform .3s ease', zIndex: 999, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <div style={{ padding: '20px 24px', background: 'var(--nova-deep)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="syne" style={{ fontSize: 20, fontWeight: 800 }}>🛒 My Cart ({cart.length})</span>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,.1)', border: 'none', width: 36, height: 36, borderRadius: '50%', color: '#fff', fontSize: 20, cursor: 'pointer', transition: 'all .2s' }}
            onMouseOver={e => e.currentTarget.style.transform = 'rotate(90deg)'}
            onMouseOut={e => e.currentTarget.style.transform = ''}>×</button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
          {cart.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', padding: 40 }}>
              <div style={{ fontSize: 80, opacity: .3, marginBottom: 20 }}>🛒</div>
              <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--muted)', marginBottom: 12 }}>Your cart is empty</div>
              <button className="btn btn-primary" onClick={onClose}>Continue Shopping</button>
            </div>
          ) : (
            <>
              {cart.map(item => (
                <div key={item._id} style={{ display: 'flex', gap: 12, padding: 14, background: 'var(--bg)', borderRadius: 10, marginBottom: 10, transition: 'background .2s' }}>
                  <img src={item.images?.[0] || 'https://via.placeholder.com/80'} alt={item.name}
                    style={{ width: 76, height: 76, objectFit: 'cover', borderRadius: 8, background: '#fff', flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 6 }}>{item.brand}</div>
                    <div className="syne" style={{ fontSize: 16, fontWeight: 700, color: 'var(--nova-orange)', marginBottom: 8 }}>{fmt(item.price * item.qty)}</div>
                    {/* Qty controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <button onClick={() => updateQty(item._id, item.qty - 1)} style={{ width: 28, height: 28, border: '1.5px solid var(--border)', background: '#fff', borderRadius: 4, cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, transition: 'all .2s' }}>−</button>
                      <span style={{ width: 32, textAlign: 'center', fontSize: 14, fontWeight: 600 }}>{item.qty}</span>
                      <button onClick={() => updateQty(item._id, item.qty + 1)} style={{ width: 28, height: 28, border: '1.5px solid var(--border)', background: '#fff', borderRadius: 4, cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, transition: 'all .2s' }}>+</button>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(item._id)} style={{ background: 'none', border: 'none', color: 'var(--nova-red)', cursor: 'pointer', fontSize: 20, padding: 4, alignSelf: 'flex-start', transition: 'transform .2s' }}
                    onMouseOver={e => e.currentTarget.style.transform = 'scale(1.2)'}
                    onMouseOut={e => e.currentTarget.style.transform = ''}>🗑</button>
                </div>
              ))}
              <button onClick={clearCart} style={{ width: '100%', padding: 10, background: 'none', border: '1px dashed var(--nova-red)', color: 'var(--nova-red)', borderRadius: 6, cursor: 'pointer', fontSize: 13, fontWeight: 600, marginTop: 4 }}>Clear Cart</button>
            </>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ borderTop: '2px solid var(--border)', padding: '20px 24px', background: '#fff' }}>
            <div style={{ marginBottom: 12, fontSize: 13, color: 'var(--muted)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}><span>Subtotal</span><span>{fmt(cartTotal)}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}><span>Shipping</span><span style={{ color: shipping === 0 ? 'var(--nova-green)' : 'inherit' }}>{shipping === 0 ? 'FREE' : fmt(shipping)}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Tax (18% GST)</span><span>{fmt(tax)}</span></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, fontSize: 18, fontWeight: 700 }}>
              <span>Total</span>
              <span className="syne" style={{ fontSize: 24, color: 'var(--nova-orange)' }}>{fmt(total)}</span>
            </div>
            <button className="btn btn-primary btn-full btn-lg" onClick={handleCheckout}>Proceed to Checkout →</button>
          </div>
        )}
      </div>
    </>
  );
}
