import { useApp } from '../context/AppContext';

const fmt = (n) => '₹' + n.toLocaleString('en-IN');

export default function ProductCard({ product, onClick }) {
  const { addToCart, toggleWish, wishlist } = useApp();
  const isWished = wishlist.includes(product._id);
  const off = product.discount || Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <div onClick={onClick} className="product-card">

      {/* Badge */}
      {product.badge && (
        <span className={`badge badge-${product.badge}`} style={{ position: 'absolute', top: 10, left: 10, zIndex: 2 }}>
          {product.badge === 'sale' ? `${off}% OFF` : product.badge.toUpperCase()}
        </span>
      )}

      {/* Wishlist btn */}
      <button onClick={e => { e.stopPropagation(); toggleWish(product._id); }}
        style={{ position: 'absolute', top: 10, right: 10, width: 32, height: 32, borderRadius: '50%', background: isWished ? '#fee2e2' : 'rgba(255,255,255,.9)', border: `1px solid ${isWished ? 'var(--nova-red)' : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, cursor: 'pointer', zIndex: 2, transition: 'all .3s' }}>
        {isWished ? '❤️' : '🤍'}
      </button>

      {/* Image */}
      <div className="product-img-wrap">
        <img src={product.images?.[0] || 'https://via.placeholder.com/300'}
          className="product-img"
          alt={product.name} />
      </div>

      {/* Info */}
      <div style={{ padding: '12px 14px 14px' }}>
        <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>{product.brand}</div>
        <div style={{ fontSize: 14, fontWeight: 500, margin: '3px 0 8px', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{product.name}</div>

        {/* Rating */}
        {product.rating > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
            <span className="stars">⭐ {product.rating.toFixed(1)}</span>
            <span style={{ fontSize: 11, color: 'var(--muted)' }}>({product.numReviews?.toLocaleString()})</span>
          </div>
        )}

        {/* Price */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
          <span className="syne" style={{ fontSize: 18, fontWeight: 700 }}>{fmt(product.price)}</span>
          {product.mrp > product.price && <span style={{ fontSize: 12, color: 'var(--muted)', textDecoration: 'line-through' }}>{fmt(product.mrp)}</span>}
          {off > 0 && <span style={{ fontSize: 12, color: 'var(--nova-green)', fontWeight: 600 }}>{off}% off</span>}
        </div>

        {/* Add to cart */}
        <button onClick={e => { e.stopPropagation(); addToCart(product); }} className="add-to-cart-btn">
          + Add to Cart
        </button>
      </div>
    </div>
  );
}
