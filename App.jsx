import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar         from './components/Navbar';
import CartDrawer     from './components/CartDrawer';
import AuthModal      from './components/AuthModal';
import Toast          from './components/Toast';
import CompareDrawer  from './components/CompareDrawer';
import RecentlyViewed from './components/RecentlyViewed';
import Home           from './pages/Home';
import Products       from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Wishlist       from './pages/Wishlist';
import Orders         from './pages/Orders';
import Checkout       from './pages/Checkout';
import Profile        from './pages/Profile';
import FlashSale      from './pages/FlashSale';
import Brands         from './pages/Brands';
import './styles/globals.css';

function Layout() {
  const [cartOpen, setCartOpen] = useState(false);
  const [authMode, setAuthMode] = useState(null); // 'login' | 'signup' | null

  return (
    <>
      <Navbar onCartOpen={() => setCartOpen(true)} onAuthOpen={setAuthMode} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      {authMode && <AuthModal mode={authMode} onClose={() => setAuthMode(null)} />}
      <Toast />
      <CompareDrawer />

      <Routes>
        <Route path="/"              element={<Home />} />
        <Route path="/products"      element={<Products />} />
        <Route path="/products/:id"  element={<ProductDetails />} />
        <Route path="/wishlist"      element={<Wishlist />} />
        <Route path="/orders"        element={<Orders />} />
        <Route path="/checkout"      element={<Checkout />} />
        <Route path="/profile"       element={<Profile />} />
        <Route path="/flash-sale"    element={<FlashSale />} />
        <Route path="/brands"        element={<Brands />} />
      </Routes>

      <RecentlyViewed />

      {/* Footer */}
      <footer style={{ background: 'var(--nova-deep)', color: '#a5b4fc', marginTop: 24, padding: '40px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 32 }}>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', fontFamily: 'Syne, sans-serif', marginBottom: 12 }}>Shop<span style={{ color: 'var(--nova-orange)' }}>Nova</span></div>
            <p style={{ fontSize: 13, lineHeight: 1.6 }}>India's favourite online shopping destination by H&R Corp. Millions of products, incredible prices.</p>
            <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 16, transition: 'background .2s' }}
                onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,.2)'}
                onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,.1)'}>f</div>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 16, transition: 'background .2s' }}
                onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,.2)'}
                onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,.1)'}>𝕏</div>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 16, transition: 'background .2s' }}
                onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,.2)'}
                onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,.1)'}>in</div>
            </div>
          </div>
          {[
            ['Quick Links', [['Home', '/'], ['Products', '/products'], ['Flash Sale ⚡', '/flash-sale'], ['Brands', '/brands']]],
            ['My Account', [['My Profile', '/profile'], ['My Orders', '/orders'], ['Wishlist', '/wishlist'], ['Checkout', '/checkout']]],
            ['Support', [['Help Centre', '#'], ['Track Order', '#'], ['Returns & Refunds', '#'], ['Contact Us', '#']]],
          ].map(([title, links]) => (
            <div key={title}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#fff', marginBottom: 12 }}>{title}</div>
              {links.map(([l, path]) => (
                <div key={l} style={{ fontSize: 13, marginBottom: 8, cursor: 'pointer', transition: 'color .2s' }}
                  onClick={() => path !== '#' && (window.location.href = path)}
                  onMouseOver={e => e.currentTarget.style.color = '#fff'}
                  onMouseOut={e => e.currentTarget.style.color = '#a5b4fc'}>{l}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,.1)', marginTop: 32, paddingTop: 20, textAlign: 'center', fontSize: 13 }}>
          © 2026 ShopNova by H&R Corp. All rights reserved. Built with ⚛️ React · Node.js · MongoDB
        </div>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Layout />
      </AppProvider>
    </BrowserRouter>
  );
}
