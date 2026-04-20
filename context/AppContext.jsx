import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { login as apiLogin, register as apiRegister, googleLogin as apiGoogleLogin, getMe, getWishlist, toggleWishlist } from '../services/api';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser]                   = useState(null);
  const [cart, setCart]                   = useState([]);
  const [wishlist, setWishlist]           = useState([]);
  const [toast, setToast]                 = useState(null);
  const [loading, setLoading]             = useState(true);
  const [compareList, setCompareList]     = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  // ── Boot: restore session ──────────────────────────────────
  useEffect(() => {
    const token = localStorage.getItem('sn_token');
    if (token) {
      getMe()
        .then(r => { setUser(r.data); fetchWishlist(); })
        .catch(() => localStorage.removeItem('sn_token'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
    const savedCart = localStorage.getItem('sn_cart');
    if (savedCart) {
      try { setCart(JSON.parse(savedCart)); } catch {}
    }
    const savedRecent = localStorage.getItem('sn_recent');
    if (savedRecent) {
      try { setRecentlyViewed(JSON.parse(savedRecent)); } catch {}
    }
  }, []);

  // Persist cart
  useEffect(() => { localStorage.setItem('sn_cart', JSON.stringify(cart)); }, [cart]);
  // Persist recently viewed
  useEffect(() => { localStorage.setItem('sn_recent', JSON.stringify(recentlyViewed)); }, [recentlyViewed]);

  // ── Toast ──────────────────────────────────────────────────
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  }, []);

  // ── Auth ───────────────────────────────────────────────────
  const loginUser = async (email, password) => {
    const { data } = await apiLogin({ email, password });
    localStorage.setItem('sn_token', data.token);
    setUser(data.user);
    fetchWishlist();
    showToast(`Welcome back, ${data.user.name.split(' ')[0]}! 👋`);
    return data.user;
  };

  const registerUser = async (name, email, password, phone) => {
    const { data } = await apiRegister({ name, email, password, phone });
    localStorage.setItem('sn_token', data.token);
    setUser(data.user);
    showToast(`Welcome to ShopNova, ${name}! 🎉`);
    return data.user;
  };

  const googleLoginUser = async (profileData) => {
    const { data } = await apiGoogleLogin(profileData);
    localStorage.setItem('sn_token', data.token);
    setUser(data.user);
    fetchWishlist();
    showToast(`Successfully signed in as ${data.user.name} 🔵`);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('sn_token');
    setUser(null);
    setWishlist([]);
    showToast('Logged out successfully');
  };

  // ── Wishlist ───────────────────────────────────────────────
  const fetchWishlist = async () => {
    try { const { data } = await getWishlist(); setWishlist(data.map(p => p._id)); }
    catch {}
  };

  const toggleWish = async (productId) => {
    if (!user) return showToast('Please login to use wishlist', 'error');
    try {
      await toggleWishlist(productId);
      setWishlist(prev =>
        prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
      );
      const isNowWished = !wishlist.includes(productId);
      showToast(isNowWished ? 'Added to Wishlist ♥' : 'Removed from Wishlist');
    } catch { showToast('Error updating wishlist', 'error'); }
  };

  // ── Cart ───────────────────────────────────────────────────
  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i._id === product._id);
      if (existing) {
        return prev.map(i => i._id === product._id ? { ...i, qty: i.qty + qty } : i);
      }
      return [...prev, { ...product, qty }];
    });
    showToast(`${product.name} added to cart 🛒`);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i._id !== id));

  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCart(prev => prev.map(i => i._id === id ? { ...i, qty } : i));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  // ── Recently Viewed ────────────────────────────────────────
  const addToRecent = useCallback((product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p._id !== product._id);
      return [product, ...filtered].slice(0, 8);
    });
  }, []);

  // ── Compare ────────────────────────────────────────────────
  const addToCompare = (product) => {
    if (compareList.find(p => p._id === product._id)) {
      return showToast('Already in comparison list', 'error');
    }
    if (compareList.length >= 3) {
      return showToast('Compare only up to 3 products', 'error');
    }
    setCompareList(prev => [...prev, product]);
    showToast(`${product.name} added to compare ⚖️`);
  };

  const removeFromCompare = (id) => setCompareList(prev => prev.filter(p => p._id !== id));
  const clearCompare = () => setCompareList([]);

  return (
    <AppContext.Provider value={{
      user, loading,
      loginUser, registerUser, googleLoginUser, logout,
      cart, addToCart, removeFromCart, updateQty, clearCart, cartTotal, cartCount,
      wishlist, toggleWish, fetchWishlist,
      toast, showToast,
      compareList, addToCompare, removeFromCompare, clearCompare,
      recentlyViewed, addToRecent,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
