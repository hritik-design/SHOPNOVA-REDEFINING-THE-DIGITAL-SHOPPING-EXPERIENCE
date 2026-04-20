import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Navbar({ onCartOpen, onAuthOpen }) {
  const { user, logout, cartCount } = useApp();
  const [search, setSearch]         = useState('');
  const [dropOpen, setDropOpen]     = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const navigate = useNavigate();
  const dropRef  = useRef();

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);
      setMobileSearch(false);
    }
  };

  const cats = ['Electronics', 'Fashion', 'Footwear', 'Kitchen', 'Sports', 'Computers', 'Books', 'Beauty', 'Home Decor', 'Toys', 'Grocery', 'Automotive'];

  return (
    <>
      {/* Top promo bar */}
      <div style={{ background: 'var(--nova-deep)', color: '#a5b4fc', fontSize: 12, textAlign: 'center', padding: '6px 0', letterSpacing: '.4px' }}>
        Free delivery on orders above ₹499 &nbsp;|&nbsp; <span style={{ color: 'var(--nova-yellow)', fontWeight: 700 }}>Use code NOVA10 for 10% off</span>
        &nbsp;|&nbsp; <span style={{ color: 'var(--nova-orange)', fontWeight: 700, cursor: 'pointer' }} onClick={() => navigate('/flash-sale')}>⚡ Flash Sale — Up to 70% OFF!</span>
      </div>

      {/* Main nav */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 200, background: 'var(--nova-deep)', height: 60, display: 'flex', alignItems: 'center', padding: '0 24px', gap: 16, boxShadow: '0 2px 16px rgba(0,0,0,.3)' }}>
        {/* Logo */}
        <span className="syne" onClick={() => navigate('/')} style={{ fontSize: 24, fontWeight: 800, color: '#fff', cursor: 'pointer', flexShrink: 0, transition: 'transform .2s' }}
          onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}>
          Shop<span style={{ color: 'var(--nova-orange)' }}>Nova</span>
        </span>

        {/* Search */}
        <form onSubmit={handleSearch} style={{ flex: 1, display: 'flex', maxWidth: 600, borderRadius: 4, overflow: 'hidden' }}>
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search products, brands, categories…"
            style={{ flex: 1, padding: '10px 16px', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize: 14 }} />
          <button type="submit" style={{ background: 'var(--nova-orange)', border: 'none', padding: '0 20px', cursor: 'pointer', color: '#fff', fontSize: 18 }}>🔍</button>
        </form>

        {/* Nav links */}
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginLeft: 'auto' }}>

          {/* Flash Sale shortcut */}
          <button onClick={() => navigate('/flash-sale')} style={{ background: 'var(--nova-red)', border: 'none', color: '#fff', cursor: 'pointer', padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 700, animation: 'pulse 2s infinite', flexShrink: 0 }}>
            ⚡ SALE
          </button>

          {/* Wishlist */}
          <button onClick={() => navigate('/wishlist')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#e2e8f0', fontSize: 13, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            <span style={{ fontSize: 20 }}>♥</span>
            <strong style={{ color: '#fff', fontSize: 11 }}>Wishlist</strong>
          </button>

          {/* Cart */}
          <button onClick={onCartOpen} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#e2e8f0', fontSize: 13, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, position: 'relative' }}>
            <span style={{ fontSize: 20 }}>🛒</span>
            <strong style={{ color: '#fff', fontSize: 11 }}>Cart</strong>
            {cartCount > 0 && (
              <span style={{ position: 'absolute', top: -8, right: -12, background: 'var(--nova-orange)', color: '#fff', borderRadius: 10, fontSize: 10, padding: '1px 6px', fontWeight: 700, animation: 'pulse 2s infinite' }}>{cartCount}</span>
            )}
          </button>

          {/* Account dropdown */}
          <div style={{ position: 'relative' }} ref={dropRef}>
            <button onClick={() => setDropOpen(v => !v)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#e2e8f0', fontSize: 13, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <span style={{ fontSize: 20 }}>{user?.avatar ? <img src={user.avatar} alt="" style={{ width: 24, height: 24, borderRadius: '50%', objectFit: 'cover' }} /> : '👤'}</span>
              <strong style={{ color: '#fff', fontSize: 11 }}>{user ? `Hi, ${user.name.split(' ')[0]}` : 'Sign In'}</strong>
            </button>
            {dropOpen && (
              <div style={{ position: 'absolute', top: 'calc(100% + 12px)', right: 0, background: '#fff', borderRadius: 12, boxShadow: '0 8px 32px rgba(0,0,0,.2)', minWidth: 230, zIndex: 300, animation: 'slideDown .2s', overflow: 'hidden' }}>
                {user ? (
                  <>
                    <div style={{ padding: 16, borderBottom: '1px solid var(--border)', background: 'linear-gradient(135deg, var(--nova-deep), #1e40af)' }}>
                      <strong style={{ color: '#fff', fontSize: 15, display: 'block' }}>{user.name}</strong>
                      <small style={{ color: '#a5b4fc', fontSize: 12 }}>{user.email}</small>
                    </div>
                    {[
                      { icon: '👤', label: 'My Profile', path: '/profile' },
                      { icon: '📦', label: 'My Orders', path: '/orders' },
                      { icon: '♥', label: 'Wishlist', path: '/wishlist' },
                      { icon: '🏷️', label: 'Shop by Brand', path: '/brands' },
                    ].map(item => (
                      <div key={item.path} onClick={() => { navigate(item.path); setDropOpen(false); }}
                        style={{ padding: '12px 16px', cursor: 'pointer', fontSize: 14, borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10, transition: 'background .15s' }}
                        onMouseOver={e => e.currentTarget.style.background = 'var(--bg)'}
                        onMouseOut={e => e.currentTarget.style.background = ''}>
                        {item.icon} {item.label}
                      </div>
                    ))}
                    <div onClick={() => { logout(); setDropOpen(false); }}
                      style={{ padding: '12px 16px', cursor: 'pointer', fontSize: 14, color: 'var(--nova-red)', display: 'flex', alignItems: 'center', gap: 10, transition: 'background .15s' }}
                      onMouseOver={e => e.currentTarget.style.background = '#fee2e2'}
                      onMouseOut={e => e.currentTarget.style.background = ''}>
                      🚪 Logout
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ padding: 16, borderBottom: '1px solid var(--border)', textAlign: 'center', background: 'var(--bg)' }}>
                      <div style={{ fontSize: 14, color: 'var(--muted)' }}>Sign in for the best experience</div>
                    </div>
                    <div onClick={() => { onAuthOpen('login'); setDropOpen(false); }}
                      style={{ padding: '14px 16px', cursor: 'pointer', fontSize: 14, borderBottom: '1px solid var(--border)', fontWeight: 600 }}
                      onMouseOver={e => e.currentTarget.style.background = 'var(--bg)'}
                      onMouseOut={e => e.currentTarget.style.background = ''}>
                      🔑 Login
                    </div>
                    <div onClick={() => { onAuthOpen('signup'); setDropOpen(false); }}
                      style={{ padding: '14px 16px', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}
                      onMouseOver={e => e.currentTarget.style.background = 'var(--bg)'}
                      onMouseOut={e => e.currentTarget.style.background = ''}>
                      ✨ Create Account
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Category bar */}
      <div style={{ background: '#fff', display: 'flex', alignItems: 'center', padding: '0 16px', borderBottom: '2px solid var(--border)', overflowX: 'auto', scrollbarWidth: 'none', position: 'sticky', top: 60, zIndex: 190, boxShadow: '0 1px 4px rgba(0,0,0,.06)' }}>
        <button onClick={() => navigate('/brands')}
          style={{ padding: '12px 14px', fontSize: 12, fontWeight: 700, color: 'var(--nova-orange)', cursor: 'pointer', whiteSpace: 'nowrap', background: 'none', border: 'none', borderBottom: '3px solid transparent', transition: 'all .2s' }}
          onMouseOver={e => { e.currentTarget.style.color = 'var(--nova-orange)'; e.currentTarget.style.borderBottomColor = 'var(--nova-orange)'; }}
          onMouseOut={e => { e.currentTarget.style.color = 'var(--nova-orange)'; e.currentTarget.style.borderBottomColor = 'transparent'; }}>
          🏷️ Brands
        </button>
        <button onClick={() => navigate('/flash-sale')}
          style={{ padding: '12px 14px', fontSize: 12, fontWeight: 700, color: 'var(--nova-red)', cursor: 'pointer', whiteSpace: 'nowrap', background: 'none', border: 'none', borderBottom: '3px solid transparent', transition: 'all .2s' }}
          onMouseOver={e => e.currentTarget.style.borderBottomColor = 'var(--nova-red)'}
          onMouseOut={e => e.currentTarget.style.borderBottomColor = 'transparent'}>
          ⚡ Flash Sale
        </button>
        {cats.map(cat => (
          <button key={cat} onClick={() => navigate(`/products?category=${cat}`)}
            style={{ padding: '12px 14px', fontSize: 12, fontWeight: 600, color: 'var(--muted)', cursor: 'pointer', whiteSpace: 'nowrap', background: 'none', border: 'none', borderBottom: '3px solid transparent', transition: 'all .2s' }}
            onMouseOver={e => { e.currentTarget.style.color = 'var(--nova-blue)'; e.currentTarget.style.borderBottomColor = 'var(--nova-blue)'; }}
            onMouseOut={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderBottomColor = 'transparent'; }}>
            {cat}
          </button>
        ))}
      </div>
    </>
  );
}
