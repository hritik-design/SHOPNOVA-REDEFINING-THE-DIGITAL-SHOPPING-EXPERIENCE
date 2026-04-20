import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function AuthModal({ mode, onClose }) {
  const { loginUser, registerUser, googleLoginUser, showToast } = useApp();
  const [tab, setTab]   = useState(mode || 'login');
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [busy, setBusy] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return showToast('Please fill all fields', 'error');
    setBusy(true);
    try { await loginUser(form.email, form.password); onClose(); }
    catch (err) { showToast(err.response?.data?.message || 'Login failed', 'error'); }
    finally { setBusy(false); }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password || !form.phone) return showToast('Please fill all fields', 'error');
    if (form.password.length < 6) return showToast('Password must be at least 6 characters', 'error');
    setBusy(true);
    try { await registerUser(form.name, form.email, form.password, form.phone); onClose(); }
    catch (err) { showToast(err.response?.data?.message || 'Signup failed', 'error'); }
    finally { setBusy(false); }
  };

  const handleGoogleAuth = async () => {
    setBusy(true);
    try {
      // Mocked Google Profile output
      const mockProfile = {
        name: 'Demo Google User',
        email: 'google@example.com',
        googleId: '10987654321_mock',
        avatar: 'https://ui-avatars.com/api/?name=Demo+Google+User&background=4285F4&color=fff'
      };
      await googleLoginUser(mockProfile);
      onClose();
    } catch (err) {
      showToast(err.response?.data?.message || 'Google Auth failed', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title syne">{tab === 'login' ? 'Welcome Back 👋' : 'Join ShopNova ✨'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          {/* Tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 24, background: 'var(--bg)', borderRadius: 8, padding: 4 }}>
            {['login', 'signup'].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: '8px', border: 'none', borderRadius: 6, fontFamily: 'inherit', fontWeight: 600, fontSize: 14, cursor: 'pointer', background: tab === t ? '#fff' : 'transparent', color: tab === t ? 'var(--nova-deep)' : 'var(--muted)', boxShadow: tab === t ? '0 1px 3px rgba(0,0,0,.1)' : 'none', transition: 'all .2s' }}>
                {t === 'login' ? 'Login' : 'Sign Up'}
              </button>
            ))}
          </div>

          {tab === 'login' ? (
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={e => set('email', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e => set('password', e.target.value)} />
              </div>
              <button className="btn btn-primary btn-full btn-lg" type="submit" disabled={busy}>{busy ? 'Logging in…' : 'Login'}</button>
              <div className="form-divider">or continue with</div>
              <button type="button" onClick={handleGoogleAuth} disabled={busy}
                style={{ width: '100%', background: '#4285F4', color: '#fff', border: 'none', padding: '12px', borderRadius: 6, fontFamily: 'inherit', fontWeight: 600, fontSize: 15, cursor: 'pointer', opacity: busy ? 0.7 : 1 }}>
                🔵 {busy ? 'Connecting...' : 'Continue with Google (Simulated)'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignup}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" type="text" placeholder="Hritik Raj" value={form.name} onChange={e => set('name', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={e => set('email', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input className="form-input" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e => set('phone', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <input className="form-input" type="password" placeholder="Min. 6 characters" value={form.password} onChange={e => set('password', e.target.value)} />
              </div>
              <button className="btn btn-primary btn-full btn-lg" type="submit" disabled={busy}>{busy ? 'Creating account…' : 'Create Account'}</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
