import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sn_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Auth ──────────────────────────────────────────────────────
export const register      = (data)        => api.post('/auth/register', data);
export const login         = (data)        => api.post('/auth/login', data);
export const getMe         = ()            => api.get('/auth/me');
export const updateProfile = (data)        => api.put('/auth/profile', data);
export const changePassword = (data)       => api.put('/auth/password', data);
export const googleLogin   = (data)        => api.post('/auth/google', data);

// ── Products ──────────────────────────────────────────────────
export const getProducts    = (params)     => api.get('/products', { params });
export const getProduct     = (id)         => api.get(`/products/${id}`);
export const getCategories  = ()           => api.get('/products/categories');
export const getBrands      = ()           => api.get('/products/brands');
export const getFlashSale   = ()           => api.get('/products/flash-sale');
export const addReview      = (id, data)   => api.post(`/products/${id}/reviews`, data);

// ── Orders ────────────────────────────────────────────────────
export const placeOrder     = (data)       => api.post('/orders', data);
export const getMyOrders    = ()           => api.get('/orders/my');
export const getOrder       = (id)         => api.get(`/orders/${id}`);

// ── Wishlist ──────────────────────────────────────────────────
export const getWishlist    = ()           => api.get('/wishlist');
export const toggleWishlist = (id)         => api.post(`/wishlist/${id}`);

// ── Coupons ───────────────────────────────────────────────────
export const validateCoupon = (code, orderTotal) =>
  api.post('/coupons/validate', { code, orderTotal });
export const getCoupons     = ()           => api.get('/coupons');

export default api;
