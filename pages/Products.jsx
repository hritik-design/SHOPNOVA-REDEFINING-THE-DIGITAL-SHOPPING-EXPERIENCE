import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getProducts, getBrands } from '../services/api';

const ALL_CATS = ['Electronics', 'Fashion', 'Footwear', 'Kitchen', 'Sports', 'Computers', 'Books', 'Beauty', 'Home Decor', 'Toys', 'Grocery', 'Automotive'];

export default function Products() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [total, setTotal]       = useState(0);
  const [loading, setLoading]   = useState(true);
  const [brands, setBrands]     = useState([]);

  const [search,   setSearch]   = useState(params.get('search') || '');
  const [category, setCategory] = useState(params.get('category') || '');
  const [brand,    setBrand]    = useState(params.get('brand') || '');
  const [sortBy,   setSortBy]   = useState(params.get('sortBy') || 'createdAt');
  const [order,    setOrder]    = useState('desc');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [page,     setPage]     = useState(1);
  const [view,     setView]     = useState('grid');

  // Load brands for filter
  useEffect(() => {
    getBrands().then(r => setBrands(r.data)).catch(() => {});
  }, []);

  const filteredBrands = category
    ? brands.filter(b => b.category === category)
    : brands;

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await getProducts({
        search, category, brand, sortBy, order,
        minPrice: minPrice || 0,
        maxPrice: maxPrice || 999999,
        page, limit: 24,
      });
      setProducts(data.products);
      setTotal(data.total);
    } finally {
      setLoading(false);
    }
  }, [search, category, brand, sortBy, order, minPrice, maxPrice, page]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const clearFilters = () => {
    setSearch(''); setCategory(''); setBrand('');
    setMinPrice(''); setMaxPrice(''); setPage(1);
  };

  const hasFilters = search || category || brand || minPrice || maxPrice;
  const totalPages = Math.ceil(total / 24);

  return (
    <div className="page-fade">

      {/* Filter bar */}
      <div style={{ background: '#fff', padding: '14px 24px', margin: '12px 24px 8px', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,.06)', display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', border: '1px solid var(--border)' }}>

        {/* Category */}
        <select value={category} onChange={e => { setCategory(e.target.value); setBrand(''); setPage(1); }}
          style={{ padding: '9px 12px', border: '1.5px solid var(--border)', borderRadius: 8, fontFamily: 'inherit', fontSize: 13, fontWeight: 500, cursor: 'pointer', minWidth: 160, outline: 'none' }}>
          <option value="">All Categories</option>
          {ALL_CATS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        {/* Brand */}
        <select value={brand} onChange={e => { setBrand(e.target.value); setPage(1); }}
          style={{ padding: '9px 12px', border: '1.5px solid var(--border)', borderRadius: 8, fontFamily: 'inherit', fontSize: 13, fontWeight: 500, cursor: 'pointer', minWidth: 150, outline: 'none' }}>
          <option value="">All Brands</option>
          {filteredBrands.slice(0, 50).map(b => <option key={b.brand} value={b.brand}>{b.brand} ({b.count})</option>)}
        </select>

        {/* Sort */}
        <select value={`${sortBy}__${order}`} onChange={e => { const [s, o] = e.target.value.split('__'); setSortBy(s); setOrder(o); setPage(1); }}
          style={{ padding: '9px 12px', border: '1.5px solid var(--border)', borderRadius: 8, fontFamily: 'inherit', fontSize: 13, fontWeight: 500, cursor: 'pointer', minWidth: 170, outline: 'none' }}>
          <option value="createdAt__desc">Newest First</option>
          <option value="price__asc">Price: Low to High</option>
          <option value="price__desc">Price: High to Low</option>
          <option value="rating__desc">Top Rated</option>
          <option value="discount__desc">Best Discount</option>
          <option value="numReviews__desc">Most Reviewed</option>
        </select>

        {/* Price range */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--muted)', whiteSpace: 'nowrap' }}>₹</span>
          <input value={minPrice} onChange={e => setMinPrice(e.target.value)} placeholder="Min" style={{ width: 72, padding: '9px 10px', border: '1.5px solid var(--border)', borderRadius: 8, fontFamily: 'inherit', fontSize: 13, outline: 'none' }} />
          <span style={{ color: 'var(--muted)', fontSize: 13 }}>–</span>
          <input value={maxPrice} onChange={e => setMaxPrice(e.target.value)} placeholder="Max" style={{ width: 72, padding: '9px 10px', border: '1.5px solid var(--border)', borderRadius: 8, fontFamily: 'inherit', fontSize: 13, outline: 'none' }} />
          <button onClick={() => { setPage(1); fetchProducts(); }} className="btn btn-primary" style={{ padding: '9px 14px', fontSize: 13 }}>Apply</button>
        </div>

        {/* Clear + View toggle */}
        <div style={{ display: 'flex', gap: 8, marginLeft: 'auto', alignItems: 'center' }}>
          {hasFilters && (
            <button onClick={clearFilters} style={{ color: 'var(--nova-red)', fontSize: 13, fontWeight: 600, cursor: 'pointer', padding: '6px 12px', borderRadius: 8, background: '#fee2e2', border: 'none', transition: 'background .2s' }}>
              ✕ Clear Filters
            </button>
          )}
          <div style={{ display: 'flex', gap: 4, background: 'var(--bg)', padding: 4, borderRadius: 8, border: '1px solid var(--border)' }}>
            {['grid', 'list'].map(v => (
              <button key={v} onClick={() => setView(v)} style={{ padding: '6px 12px', border: 'none', background: view === v ? '#fff' : 'transparent', cursor: 'pointer', borderRadius: 6, fontSize: 16, boxShadow: view === v ? '0 1px 4px rgba(0,0,0,.1)' : 'none', transition: 'all .2s' }}>
                {v === 'grid' ? '⊞' : '☰'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active filter chips */}
      {hasFilters && (
        <div style={{ padding: '0 24px 8px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {category && <span style={{ background: '#dbeafe', color: 'var(--nova-blue)', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>📁 {category}</span>}
          {brand && <span style={{ background: '#ede9fe', color: '#7c3aed', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>🏷️ {brand}</span>}
          {search && <span style={{ background: '#fef3c7', color: '#92400e', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>🔍 "{search}"</span>}
          {(minPrice || maxPrice) && <span style={{ background: '#dcfce7', color: '#166534', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>💰 ₹{minPrice || '0'} – ₹{maxPrice || '∞'}</span>}
        </div>
      )}

      {/* Results header */}
      <div style={{ padding: '0 24px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 14, color: 'var(--muted)' }}>
          {loading ? 'Loading…' : <><strong style={{ color: 'var(--text)' }}>{total.toLocaleString('en-IN')}</strong> products found</>}
        </div>
        {!loading && total > 0 && (
          <div style={{ fontSize: 13, color: 'var(--muted)' }}>Page {page} of {totalPages}</div>
        )}
      </div>

      {/* Grid / List */}
      <div style={{ padding: '0 24px 32px' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}><div className="spinner" /></div>
        ) : products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px' }}>
            <div style={{ fontSize: 70, opacity: .3, marginBottom: 16 }}>🔍</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--nova-deep)', marginBottom: 8 }}>No products found</div>
            <div style={{ color: 'var(--muted)', marginBottom: 24 }}>Try adjusting your filters or search query</div>
            <button className="btn btn-primary" style={{ marginRight: 12 }} onClick={clearFilters}>Clear Filters</button>
            <button className="btn btn-outline" onClick={() => navigate('/')}>Back to Home</button>
          </div>
        ) : (
          <>
            <div style={{
              display: 'grid',
              gridTemplateColumns: view === 'list' ? '1fr' : 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: 16,
            }}>
              {products.map(p => (
                <ProductCard key={p._id} product={p} onClick={() => navigate(`/products/${p._id}`)} listView={view === 'list'} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 40, flexWrap: 'wrap' }}>
                <button disabled={page === 1} onClick={() => setPage(1)} className="btn btn-outline" style={{ padding: '8px 14px', fontSize: 13 }}>««</button>
                <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="btn btn-outline" style={{ padding: '8px 16px' }}>← Prev</button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pg = Math.max(1, Math.min(totalPages - 4, page - 2)) + i;
                  return (
                    <button key={pg} onClick={() => setPage(pg)}
                      style={{ padding: '8px 14px', border: `1.5px solid ${pg === page ? 'var(--nova-blue)' : 'var(--border)'}`, background: pg === page ? 'var(--nova-blue)' : '#fff', color: pg === page ? '#fff' : 'var(--text)', borderRadius: 8, cursor: 'pointer', fontWeight: pg === page ? 700 : 400, fontSize: 14 }}>
                      {pg}
                    </button>
                  );
                })}
                <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="btn btn-outline" style={{ padding: '8px 16px' }}>Next →</button>
                <button disabled={page === totalPages} onClick={() => setPage(totalPages)} className="btn btn-outline" style={{ padding: '8px 14px', fontSize: 13 }}>»»</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
