import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProduct, addReview } from '../services/api';
import { useApp } from '../context/AppContext';

const fmt = (n) => '₹' + n.toLocaleString('en-IN');

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, addToCart, wishlist, toggleWish, showToast, addToRecent, addToCompare } = useApp();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    getProduct(id)
      .then(res => { setProduct(res.data); addToRecent(res.data); })
      .catch(() => showToast('Product not found or error loading', 'error'))
      .finally(() => setLoading(false));
  }, [id, showToast, addToRecent]);

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!user) return showToast('Please login to leave a review', 'error');
    if (!reviewForm.comment.trim()) return;
    setSubmittingReview(true);
    try {
      await addReview(id, reviewForm);
      showToast('Review added successfully! 🎉');
      setReviewForm({ rating: 5, comment: '' });
      // Refresh
      const res = await getProduct(id);
      setProduct(res.data);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to submit review', 'error');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) return <div className="page-fade" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}><div className="spinner" /></div>;
  if (!product) return <div className="page-fade" style={{ textAlign: 'center', padding: '100px 24px', color: 'var(--muted)', fontSize: 18 }}>Product not found. <button onClick={() => navigate('/products')} className="btn btn-outline" style={{ display: 'block', margin: '20px auto' }}>Back to Products</button></div>;

  const isWished = wishlist.includes(product._id);

  return (
    <div className="page-fade">
      {/* Breadcrumb & Navigation */}
      <div style={{ padding: '20px 24px', display: 'flex', gap: 12, alignItems: 'center', background: '#fff', borderBottom: '1px solid var(--border)', position: 'sticky', top: 60, zIndex: 90 }}>
        <button onClick={() => navigate(-1)} className="btn btn-ghost" style={{ padding: '8px 12px', fontSize: 14 }}>← Back</button>
        <span style={{ color: 'var(--muted)', fontSize: 14 }}>/ {product.category} / {product.name}</span>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 48 }}>
        
        {/* Left Side: Images */}
        <div>
          <div style={{ background: '#f8fafc', borderRadius: 16, padding: 24, position: 'relative', overflow: 'hidden', boxShadow: 'rgba(0,0,0,0.05) 0px 10px 30px' }}>
            {product.badge && (
              <span style={{ position: 'absolute', top: 20, left: 20, background: product.badge === 'sale' ? 'var(--nova-red)' : 'var(--nova-deep)', color: '#fff', padding: '6px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700, textTransform: 'uppercase', zIndex: 1 }}>
                {product.badge}
              </span>
            )}
            <button onClick={() => toggleWish(product._id)} style={{ position: 'absolute', top: 20, right: 20, background: '#fff', border: 'none', borderRadius: '50%', width: 44, height: 44, boxShadow: '0 4px 12px rgba(0,0,0,.1)', cursor: 'pointer', fontSize: 22, color: isWished ? 'var(--nova-red)' : 'var(--muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1, transition: 'all .2s' }}
              onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}>
              {isWished ? '♥' : '♡'}
            </button>
            <img src={product.images[0] || 'https://via.placeholder.com/600'} alt={product.name} style={{ width: '100%', height: 'auto', maxHeight: 500, objectFit: 'contain', mixBlendMode: 'multiply' }} />
          </div>
        </div>

        {/* Right Side: Details */}
        <div>
          <div style={{ color: 'var(--nova-orange)', fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', fontSize: 13, marginBottom: 8 }}>{product.brand}</div>
          <h1 className="syne" style={{ fontSize: 36, fontWeight: 800, color: 'var(--nova-deep)', lineHeight: 1.2, marginBottom: 16 }}>{product.name}</h1>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, fontSize: 14 }}>
            <div style={{ display: 'flex', color: 'var(--nova-yellow)' }}>
              {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}
            </div>
            <span style={{ color: 'var(--muted)' }}>{product.rating.toFixed(1)} ({product.numReviews} reviews)</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 24 }}>
            <span className="syne" style={{ fontSize: 36, fontWeight: 700, color: 'var(--nova-deep)' }}>{fmt(product.price)}</span>
            {product.discount > 0 && (
              <>
                <span style={{ fontSize: 18, color: 'var(--muted)', textDecoration: 'line-through' }}>{fmt(product.mrp)}</span>
                <span style={{ background: '#dcfce7', color: 'var(--nova-green)', padding: '4px 8px', borderRadius: 6, fontSize: 13, fontWeight: 700 }}>{product.discount}% OFF</span>
              </>
            )}
          </div>

          <p style={{ color: 'var(--text)', fontSize: 16, lineHeight: 1.6, marginBottom: 32 }}>
            {product.description}
          </p>

          <div style={{ background: 'var(--bg)', borderRadius: 12, padding: 20, marginBottom: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <span style={{ fontSize: 15, fontWeight: 600 }}>Quantity</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', border: '1.5px solid var(--border)', borderRadius: 6, padding: '4px' }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ background: 'none', border: 'none', width: 28, height: 28, fontSize: 18, cursor: 'pointer', fontWeight: 600 }}>−</button>
                <span style={{ width: 32, textAlign: 'center', fontSize: 15, fontWeight: 600 }}>{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} style={{ background: 'none', border: 'none', width: 28, height: 28, fontSize: 18, cursor: 'pointer', fontWeight: 600 }}>+</button>
              </div>
              <span style={{ fontSize: 13, color: product.stock > 10 ? 'var(--nova-green)' : 'var(--nova-red)', marginLeft: 'auto', fontWeight: 600 }}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </span>
            </div>

            <button disabled={product.stock === 0} onClick={() => addToCart(product, qty)} className="btn btn-primary btn-full btn-lg" style={{ fontSize: 16, height: 56, boxShadow: '0 8px 24px rgba(37,99,235,.25)' }}>
              {product.stock > 0 ? 'Add to Cart 🛒' : 'Out of Stock'}
            </button>
            <button onClick={() => addToCompare(product)} className="btn btn-outline btn-full" style={{ marginTop: 10 }}>
              ⚖️ Add to Compare
            </button>
          </div>

          {/* Secure features */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, borderTop: '2px dashed var(--border)', paddingTop: 24 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ fontSize: 24 }}>🚚</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>Fast Delivery</div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>Usually ships in 24 hrs</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ fontSize: 24 }}>🛡</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>Buyer Protection</div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>Secure payment & returns</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div style={{ background: '#fff', borderTop: '1px solid var(--border)', padding: '60px 24px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <h2 className="syne" style={{ fontSize: 28, fontWeight: 800, color: 'var(--nova-deep)', marginBottom: 32 }}>Customer Reviews</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48 }}>
            
            {/* Create Review */}
            <div style={{ background: 'var(--bg)', borderRadius: 16, padding: 32, alignSelf: 'flex-start' }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Write a Review</h3>
              <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 24 }}>Share your thoughts and experiences with this product to help others.</p>
              
              {!user ? (
                <button className="btn btn-outline btn-full" onClick={() => showToast('Please login to write a review', 'error')}>Login to Review</button>
              ) : (
                <form onSubmit={handleAddReview}>
                  <div className="form-group">
                    <label className="form-label">Rating</label>
                    <select className="form-input" value={reviewForm.rating} onChange={e => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}>
                      {[5, 4, 3, 2, 1].map(r => <option key={r} value={r}>{r} - {r === 5 ? 'Excellent' : r === 4 ? 'Good' : r === 3 ? 'Average' : r === 2 ? 'Poor' : 'Terrible'}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Your Review</label>
                    <textarea className="form-input" rows={4} placeholder="What did you like or dislike?" value={reviewForm.comment} onChange={e => setReviewForm({ ...reviewForm, comment: e.target.value })} required />
                  </div>
                  <button type="submit" className="btn btn-primary btn-full" disabled={submittingReview}>
                    {submittingReview ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              )}
            </div>

            {/* List Reviews */}
            <div>
              {product.reviews.length === 0 ? (
                <div style={{ padding: 40, textAlign: 'center', background: '#f8fafc', borderRadius: 16, color: 'var(--muted)', fontSize: 15 }}>
                  No reviews yet. Be the first to review!
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {product.reviews.map(review => (
                    <div key={review._id} style={{ paddingBottom: 20, borderBottom: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                        <div style={{ fontWeight: 600, fontSize: 15 }}>{review.name}</div>
                        <div style={{ color: 'var(--nova-yellow)', fontSize: 14 }}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</div>
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 12 }}>
                        {new Date(review.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </div>
                      <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--text)' }}>{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
