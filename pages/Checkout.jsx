import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { placeOrder } from '../services/api';
import CouponBox from '../components/CouponBox';

const fmt = (n) => '₹' + n.toLocaleString('en-IN');

export default function Checkout() {
  const navigate = useNavigate();
  const { user, cart, cartTotal, clearCart, showToast } = useApp();

  const [step, setStep]               = useState(1);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [shipping, setShipping]       = useState({
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    pincode: user?.address?.pincode || '',
  });
  const [paymentMethod, setPaymentMethod] = useState('Credit Card (Simulated)');
  const [isProcessing, setIsProcessing]   = useState(false);

  useEffect(() => {
    if (!user) {
      showToast('Please login to checkout', 'error');
      navigate('/');
    } else if (cart.length === 0) {
      navigate('/products');
    }
  }, [user, cart, navigate, showToast]);

  if (!user || cart.length === 0) return null;

  const shippingCost   = cartTotal > 499 ? 0 : 49;
  const tax            = Math.round(cartTotal * 0.18);
  const discount       = appliedCoupon?.discountAmount || 0;
  const total          = cartTotal + shippingCost + tax - discount;

  const handleNext = (e) => {
    e.preventDefault();
    if (step === 1 && (!shipping.street || !shipping.city || !shipping.state || !shipping.pincode)) {
      return showToast('Please complete the shipping address', 'error');
    }
    setStep(s => s + 1);
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    try {
      const orderData = {
        items: cart.map(i => ({ product: i._id, quantity: i.qty })),
        shippingAddress: shipping,
        paymentMethod,
        couponCode: appliedCoupon?.code,
        discountAmount: discount,
      };
      await new Promise(r => setTimeout(r, 1500)); // simulate payment
      await placeOrder(orderData);
      showToast('Order placed successfully! 🎉');
      clearCart();
      navigate('/orders');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to place order', 'error');
      setIsProcessing(false);
    }
  };

  const setShp = (k, v) => setShipping(s => ({ ...s, [k]: v }));

  const steps = ['Shipping', 'Payment', 'Review'];

  return (
    <div className="page-fade" style={{ background: 'var(--bg)', minHeight: 'calc(100vh - 60px)', padding: '32px 24px' }}>
      <div style={{ maxWidth: 1050, margin: '0 auto' }}>

        {/* Step indicator */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 0, marginBottom: 32 }}>
          {steps.map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: i + 1 <= step ? 'var(--nova-blue)' : 'var(--border)',
                  color: i + 1 <= step ? '#fff' : 'var(--muted)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: 15, transition: 'all .3s',
                }}>
                  {i + 1 < step ? '✓' : i + 1}
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: i + 1 === step ? 'var(--nova-blue)' : 'var(--muted)' }}>{s}</span>
              </div>
              {i < steps.length - 1 && (
                <div style={{ width: 80, height: 2, background: i + 1 < step ? 'var(--nova-blue)' : 'var(--border)', margin: '0 4px', marginBottom: 20, transition: 'background .3s' }} />
              )}
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)', gap: 28 }}>

          {/* Left: Steps */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Step 1: Shipping */}
            <div style={{ background: '#fff', borderRadius: 14, padding: 28, opacity: step === 1 ? 1 : 0.7, transition: 'opacity .3s', boxShadow: step === 1 ? '0 4px 16px rgba(37,99,235,.1)' : 'none', border: step === 1 ? '1.5px solid var(--nova-blue)' : '1.5px solid var(--border)' }}>
              <h2 className="syne" style={{ fontSize: 18, fontWeight: 800, marginBottom: step === 1 ? 20 : 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>📍 Shipping Address</span>
                {step > 1 && <button onClick={() => setStep(1)} style={{ background: 'none', border: 'none', color: 'var(--nova-blue)', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>Edit</button>}
              </h2>
              {step === 1 && (
                <form onSubmit={handleNext}>
                  <div className="form-group">
                    <label className="form-label">Street Address</label>
                    <textarea className="form-input" rows={2} required value={shipping.street} onChange={e => setShp('street', e.target.value)} placeholder="House no., Street, Area..." />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
                    <div className="form-group">
                      <label className="form-label">City</label>
                      <input className="form-input" required value={shipping.city} onChange={e => setShp('city', e.target.value)} placeholder="Mumbai" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">State</label>
                      <input className="form-input" required value={shipping.state} onChange={e => setShp('state', e.target.value)} placeholder="Maharashtra" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Pincode</label>
                      <input className="form-input" required value={shipping.pincode} onChange={e => setShp('pincode', e.target.value)} placeholder="400001" maxLength={6} />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ marginTop: 4 }}>Continue to Payment →</button>
                </form>
              )}
              {step > 1 && (
                <div style={{ marginTop: 10, fontSize: 14, color: 'var(--muted)', padding: '10px 14px', background: 'var(--bg)', borderRadius: 8 }}>
                  📍 {shipping.street}, {shipping.city}, {shipping.state} - {shipping.pincode}
                </div>
              )}
            </div>

            {/* Step 2: Payment */}
            <div style={{ background: '#fff', borderRadius: 14, padding: 28, opacity: step >= 2 ? 1 : 0.4, pointerEvents: step >= 2 ? 'auto' : 'none', transition: 'opacity .3s', boxShadow: step === 2 ? '0 4px 16px rgba(37,99,235,.1)' : 'none', border: step === 2 ? '1.5px solid var(--nova-blue)' : '1.5px solid var(--border)' }}>
              <h2 className="syne" style={{ fontSize: 18, fontWeight: 800, marginBottom: step === 2 ? 20 : 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>💳 Payment Method</span>
                {step > 2 && <button onClick={() => setStep(2)} style={{ background: 'none', border: 'none', color: 'var(--nova-blue)', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>Edit</button>}
              </h2>
              {step === 2 && (
                <form onSubmit={handleNext}>
                  {[
                    { id: 'Credit Card (Simulated)', icon: '💳', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, Rupay' },
                    { id: 'UPI (Simulated)', icon: '📱', label: 'UPI', sub: 'PhonePe, GPay, Paytm' },
                    { id: 'Cash On Delivery', icon: '💵', label: 'Cash On Delivery', sub: 'Pay when delivered' },
                  ].map(pm => (
                    <div key={pm.id} onClick={() => setPaymentMethod(pm.id)}
                      style={{ border: `1.5px solid ${paymentMethod === pm.id ? 'var(--nova-blue)' : 'var(--border)'}`, background: paymentMethod === pm.id ? 'var(--nova-light-blue)' : '#fff', borderRadius: 10, padding: 16, marginBottom: 12, cursor: 'pointer', transition: 'all .2s', display: 'flex', alignItems: 'center', gap: 14 }}>
                      <input type="radio" checked={paymentMethod === pm.id} onChange={() => setPaymentMethod(pm.id)} style={{ accentColor: 'var(--nova-blue)' }} />
                      <span style={{ fontSize: 20 }}>{pm.icon}</span>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--nova-deep)' }}>{pm.label}</div>
                        <div style={{ fontSize: 12, color: 'var(--muted)' }}>{pm.sub}</div>
                      </div>
                    </div>
                  ))}
                  {paymentMethod === 'Credit Card (Simulated)' && (
                    <div style={{ padding: 16, background: 'var(--bg)', borderRadius: 10, marginBottom: 16 }}>
                      <input className="form-input" placeholder="Card Number" defaultValue="4242 4242 4242 4242" style={{ marginBottom: 10 }} />
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                        <input className="form-input" placeholder="MM/YY" defaultValue="12/26" />
                        <input className="form-input" placeholder="CVC" defaultValue="123" />
                      </div>
                      <div style={{ marginTop: 10, fontSize: 12, color: 'var(--muted)' }}>🔒 Your payment info is encrypted</div>
                    </div>
                  )}
                  {paymentMethod === 'UPI (Simulated)' && (
                    <div style={{ padding: 16, background: 'var(--bg)', borderRadius: 10, marginBottom: 16 }}>
                      <input className="form-input" placeholder="UPI ID (e.g., name@upi)" />
                    </div>
                  )}
                  <button type="submit" className="btn btn-primary">Review Order →</button>
                </form>
              )}
              {step > 2 && (
                <div style={{ marginTop: 10, fontSize: 14, color: 'var(--muted)', padding: '10px 14px', background: 'var(--bg)', borderRadius: 8 }}>
                  {paymentMethod === 'Credit Card (Simulated)' ? '💳' : paymentMethod === 'UPI (Simulated)' ? '📱' : '💵'} {paymentMethod}
                </div>
              )}
            </div>

            {/* Step 3: Review */}
            <div style={{ background: '#fff', borderRadius: 14, padding: 28, opacity: step === 3 ? 1 : 0.4, pointerEvents: step === 3 ? 'auto' : 'none', transition: 'opacity .3s', boxShadow: step === 3 ? '0 4px 16px rgba(37,99,235,.1)' : 'none', border: step === 3 ? '1.5px solid var(--nova-blue)' : '1.5px solid var(--border)' }}>
              <h2 className="syne" style={{ fontSize: 18, fontWeight: 800, marginBottom: step === 3 ? 20 : 0 }}>✅ Review & Place Order</h2>
              {step === 3 && (
                <div>
                  <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 10, padding: 16, marginBottom: 20 }}>
                    <div style={{ fontSize: 13, color: '#166534' }}>📍 Shipping to: <strong>{shipping.street}, {shipping.city} - {shipping.pincode}</strong></div>
                    <div style={{ fontSize: 13, color: '#166534', marginTop: 4 }}>💳 Payment: <strong>{paymentMethod}</strong></div>
                  </div>
                  <button onClick={handlePlaceOrder} disabled={isProcessing} className="btn btn-primary btn-lg"
                    style={{ fontSize: 16, width: '100%', height: 56, boxShadow: '0 4px 16px rgba(249,115,22,.3)' }}>
                    {isProcessing ? (
                      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                        <span className="spinner" style={{ width: 18, height: 18 }} /> Processing...
                      </span>
                    ) : `🛒 Place Order • ${fmt(total)}`}
                  </button>
                  <p style={{ fontSize: 12, color: 'var(--muted)', textAlign: 'center', marginTop: 12 }}>By placing this order, you agree to our Terms & Conditions</p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Order Summary */}
          <div>
            <div style={{ background: '#fff', borderRadius: 14, padding: 24, position: 'sticky', top: 100, boxShadow: '0 2px 8px rgba(0,0,0,.06)', border: '1px solid var(--border)' }}>
              <h2 className="syne" style={{ fontSize: 18, fontWeight: 800, borderBottom: '1px solid var(--border)', paddingBottom: 14, marginBottom: 16 }}>Order Summary</h2>

              {/* Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 20, maxHeight: 260, overflowY: 'auto' }}>
                {cart.map(item => (
                  <div key={item._id} style={{ display: 'flex', gap: 12 }}>
                    <img src={item.images?.[0] || 'https://via.placeholder.com/60'} alt={item.name} style={{ width: 56, height: 56, borderRadius: 8, objectFit: 'cover', background: '#f8fafc', flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{item.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Qty: {item.qty}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--nova-orange)' }}>{fmt(item.price * item.qty)}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon */}
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16, marginBottom: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--nova-deep)', marginBottom: 10 }}>🎟️ Have a Coupon?</div>
                <CouponBox
                  orderTotal={cartTotal}
                  appliedCoupon={appliedCoupon}
                  onApply={setAppliedCoupon}
                  onRemove={() => setAppliedCoupon(null)}
                />
              </div>

              {/* Price breakdown */}
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16, fontSize: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: 'var(--muted)' }}>Subtotal ({cart.reduce((s,i)=>s+i.qty,0)} items)</span>
                  <span style={{ fontWeight: 600 }}>{fmt(cartTotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: 'var(--muted)' }}>Shipping</span>
                  <span style={{ fontWeight: 600, color: shippingCost === 0 ? 'var(--nova-green)' : 'inherit' }}>{shippingCost === 0 ? 'FREE' : fmt(shippingCost)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: 'var(--muted)' }}>Tax (18% GST)</span>
                  <span style={{ fontWeight: 600 }}>{fmt(tax)}</span>
                </div>
                {discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ color: 'var(--nova-green)' }}>Coupon ({appliedCoupon?.code})</span>
                    <span style={{ fontWeight: 600, color: 'var(--nova-green)' }}>−{fmt(discount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid var(--border)', paddingTop: 14, marginTop: 4 }}>
                  <span style={{ fontWeight: 800, fontSize: 16 }}>Order Total</span>
                  <span className="syne" style={{ fontSize: 22, fontWeight: 800, color: 'var(--nova-orange)' }}>{fmt(total)}</span>
                </div>
                {discount > 0 && (
                  <div style={{ background: '#f0fdf4', borderRadius: 8, padding: '8px 12px', marginTop: 10, textAlign: 'center', fontSize: 13, color: 'var(--nova-green)', fontWeight: 700 }}>
                    🎉 You're saving {fmt(discount)} on this order!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
