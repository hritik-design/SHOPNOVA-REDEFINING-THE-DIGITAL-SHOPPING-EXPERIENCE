import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProducts } from '../services/api';

const fmt = (n) => '₹' + n.toLocaleString('en-IN');

export default function SearchBar({ onClose }) {
  const [query, setQuery]         = useState('');
  const [results, setResults]     = useState([]);
  const [loading, setLoading]     = useState(false);
  const [focused, setFocused]     = useState(false);
  const navigate                  = useNavigate();
  const inputRef                  = useRef();
  const debounceRef               = useRef();

  useEffect(() => { inputRef.current?.focus(); }, []);

  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const { data } = await getProducts({ search: query, limit: 6 });
        setResults(data.products);
      } catch { setResults([]); }
      finally { setLoading(false); }
    }, 300);
    return () => clearTimeout(debounceRef.current);
  }, [query]);

  const go = (path) => {
    navigate(path);
    onClose?.();
  };

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 640, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', background: '#fff', borderRadius: 12, boxShadow: '0 8px 32px rgba(0,0,0,.15)', border: '2px solid var(--nova-blue)', overflow: 'hidden' }}>
        <span style={{ padding: '0 16px', fontSize: 20, color: 'var(--muted)' }}>🔍</span>
        <input
          ref={inputRef}
          value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 200)}
          onKeyDown={e => {
            if (e.key === 'Enter' && query.trim()) {
              go(`/products?search=${encodeURIComponent(query.trim())}`);
            }
            if (e.key === 'Escape') onClose?.();
          }}
          placeholder="Search products, brands, categories..."
          style={{ flex: 1, padding: '14px 0', fontSize: 16, border: 'none', outline: 'none', fontFamily: 'inherit', color: 'var(--text)', background: 'transparent' }}
        />
        {query && (
          <button onClick={() => setQuery('')} style={{ padding: '0 12px', background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: 'var(--muted)' }}>×</button>
        )}
        <button onClick={() => query.trim() && go(`/products?search=${encodeURIComponent(query.trim())}`)}
          style={{ padding: '14px 20px', background: 'var(--nova-blue)', border: 'none', color: '#fff', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', transition: 'background .2s' }}>
          Search
        </button>
      </div>

      {/* Dropdown Results */}
      {focused && (query.trim()) && (
        <div style={{ position: 'absolute', top: 'calc(100% + 8px)', left: 0, right: 0, background: '#fff', borderRadius: 12, boxShadow: '0 16px 48px rgba(0,0,0,.15)', zIndex: 1000, overflow: 'hidden', border: '1px solid var(--border)' }}>
          {loading ? (
            <div style={{ padding: 20, textAlign: 'center', color: 'var(--muted)' }}>Searching...</div>
          ) : results.length === 0 ? (
            <div style={{ padding: 20, textAlign: 'center', color: 'var(--muted)' }}>No products found for "{query}"</div>
          ) : (
            <>
              {results.map(p => (
                <div key={p._id}
                  onMouseDown={() => go(`/products/${p._id}`)}
                  style={{ display: 'flex', gap: 12, padding: '12px 16px', cursor: 'pointer', borderBottom: '1px solid var(--border)', transition: 'background .15s' }}
                  onMouseOver={e => e.currentTarget.style.background = 'var(--bg)'}
                  onMouseOut={e => e.currentTarget.style.background = '#fff'}>
                  <img src={p.images?.[0]} alt={p.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 8, background: '#f8fafc', flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>{p.category} • {p.brand}</div>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--nova-orange)', whiteSpace: 'nowrap', alignSelf: 'center' }}>{fmt(p.price)}</div>
                </div>
              ))}
              <div onMouseDown={() => go(`/products?search=${encodeURIComponent(query.trim())}`)}
                style={{ padding: '12px 16px', textAlign: 'center', color: 'var(--nova-blue)', fontWeight: 600, fontSize: 14, cursor: 'pointer', background: 'var(--bg)' }}>
                See all results for "{query}" →
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
