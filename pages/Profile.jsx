import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { updateProfile, changePassword } from '../services/api';

export default function Profile() {
  const { user, logout, showToast, fetchWishlist } = useApp();
  const navigate = useNavigate();

  const [tab, setTab]               = useState('profile');
  const [form, setForm]             = useState({ name: '', phone: '', street: '', city: '', state: '', pincode: '' });
  const [passForm, setPassForm]     = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [saving, setSaving]         = useState(false);
  const [savingPass, setSavingPass] = useState(false);

  useEffect(() => {
    if (!user) { navigate('/'); return; }
    setForm({
      name: user.name || '',
      phone: user.phone || '',
      street: user.address?.street || '',
      city: user.address?.city || '',
      state: user.address?.state || '',
      pincode: user.address?.pincode || '',
    });
  }, [user, navigate]);

  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const setP = (k, v) => setPassForm(f => ({ ...f, [k]: v }));

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({
        name: form.name,
        phone: form.phone,
        address: { street: form.street, city: form.city, state: form.state, pincode: form.pincode },
      });
      showToast('Profile updated successfully! ✅');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update profile', 'error');
    } finally { setSaving(false); }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passForm.newPassword !== passForm.confirmPassword) {
      return showToast('Passwords do not match', 'error');
    }
    if (passForm.newPassword.length < 6) {
      return showToast('Password must be at least 6 characters', 'error');
    }
    setSavingPass(true);
    try {
      await changePassword({ currentPassword: passForm.currentPassword, newPassword: passForm.newPassword });
      showToast('Password changed successfully! 🔒');
      setPassForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to change password', 'error');
    } finally { setSavingPass(false); }
  };

  if (!user) return null;

  const TABS = [
    { id: 'profile', label: '👤 Profile' },
    { id: 'address', label: '📍 Address' },
    { id: 'security', label: '🔒 Security' },
  ];

  return (
    <div className="page-fade" style={{ background: 'var(--bg)', minHeight: 'calc(100vh - 60px)', padding: '40px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ background: 'linear-gradient(135deg, var(--nova-deep), #1e40af)', borderRadius: 16, padding: '40px 32px', marginBottom: 32, color: '#fff', display: 'flex', alignItems: 'center', gap: 24 }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--nova-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 800, flexShrink: 0, boxShadow: '0 4px 16px rgba(0,0,0,.2)' }}>
            {user.avatar ? <img src={user.avatar} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /> : user.name?.[0]?.toUpperCase()}
          </div>
          <div style={{ flex: 1 }}>
            <div className="syne" style={{ fontSize: 26, fontWeight: 800 }}>{user.name}</div>
            <div style={{ color: '#a5b4fc', fontSize: 14, marginTop: 4 }}>{user.email}</div>
            {user.phone && <div style={{ color: '#a5b4fc', fontSize: 14 }}>{user.phone}</div>}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn" onClick={() => navigate('/orders')} style={{ background: 'rgba(255,255,255,.15)', border: 'none', color: '#fff', fontSize: 13 }}>📦 My Orders</button>
            <button className="btn" onClick={() => navigate('/wishlist')} style={{ background: 'rgba(255,255,255,.15)', border: 'none', color: '#fff', fontSize: 13 }}>♥ Wishlist</button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 24 }}>

          {/* Sidebar */}
          <div>
            <div style={{ background: '#fff', borderRadius: 12, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,.06)' }}>
              {TABS.map(t => (
                <button key={t.id} onClick={() => setTab(t.id)}
                  style={{ width: '100%', padding: '14px 20px', background: tab === t.id ? 'var(--nova-light-blue)' : 'none', border: 'none', color: tab === t.id ? 'var(--nova-blue)' : 'var(--text)', fontWeight: tab === t.id ? 700 : 500, cursor: 'pointer', textAlign: 'left', fontSize: 14, fontFamily: 'inherit', borderLeft: tab === t.id ? '3px solid var(--nova-blue)' : '3px solid transparent', transition: 'all .2s' }}>
                  {t.label}
                </button>
              ))}
              <div style={{ height: 1, background: 'var(--border)' }} />
              <button onClick={logout}
                style={{ width: '100%', padding: '14px 20px', background: 'none', border: 'none', color: 'var(--nova-red)', fontWeight: 600, cursor: 'pointer', textAlign: 'left', fontSize: 14, fontFamily: 'inherit', borderLeft: '3px solid transparent', transition: 'background .2s' }}
                onMouseOver={e => e.currentTarget.style.background = '#fee2e2'}
                onMouseOut={e => e.currentTarget.style.background = 'none'}>
                🚪 Logout
              </button>
            </div>
          </div>

          {/* Main Area */}
          <div style={{ background: '#fff', borderRadius: 12, padding: 32, boxShadow: '0 2px 8px rgba(0,0,0,.06)' }}>

            {/* Profile Tab */}
            {tab === 'profile' && (
              <form onSubmit={handleSaveProfile}>
                <h2 className="syne" style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>Personal Information</h2>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input className="form-input" value={form.name} onChange={e => setF('name', e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input className="form-input" value={user.email} disabled style={{ opacity: 0.6, cursor: 'not-allowed' }} />
                  <span style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4, display: 'block' }}>Email cannot be changed</span>
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input className="form-input" value={form.phone} onChange={e => setF('phone', e.target.value)} placeholder="+91 9876543210" />
                </div>
                <button type="submit" disabled={saving} className="btn btn-primary" style={{ marginTop: 8 }}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            )}

            {/* Address Tab */}
            {tab === 'address' && (
              <form onSubmit={handleSaveProfile}>
                <h2 className="syne" style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>Delivery Address</h2>
                <div className="form-group">
                  <label className="form-label">Street Address</label>
                  <textarea className="form-input" rows={2} value={form.street} onChange={e => setF('street', e.target.value)} placeholder="House no., Street, Area..." />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input className="form-input" value={form.city} onChange={e => setF('city', e.target.value)} placeholder="Mumbai" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">State</label>
                    <input className="form-input" value={form.state} onChange={e => setF('state', e.target.value)} placeholder="Maharashtra" />
                  </div>
                </div>
                <div className="form-group" style={{ maxWidth: 200 }}>
                  <label className="form-label">Pincode</label>
                  <input className="form-input" value={form.pincode} onChange={e => setF('pincode', e.target.value)} placeholder="400001" maxLength={6} />
                </div>
                <button type="submit" disabled={saving} className="btn btn-primary" style={{ marginTop: 8 }}>
                  {saving ? 'Saving...' : 'Save Address'}
                </button>
              </form>
            )}

            {/* Security Tab */}
            {tab === 'security' && (
              user.googleId ? (
                <div style={{ textAlign: 'center', padding: '60px 24px', color: 'var(--muted)' }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>🔵</div>
                  <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Google Sign-In Account</div>
                  <p>Your account uses Google Sign-In. Password management is handled by Google.</p>
                </div>
              ) : (
                <form onSubmit={handleChangePassword}>
                  <h2 className="syne" style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>Change Password</h2>
                  <div className="form-group">
                    <label className="form-label">Current Password</label>
                    <input type="password" className="form-input" value={passForm.currentPassword} onChange={e => setP('currentPassword', e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">New Password</label>
                    <input type="password" className="form-input" value={passForm.newPassword} onChange={e => setP('newPassword', e.target.value)} required minLength={6} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Confirm New Password</label>
                    <input type="password" className="form-input" value={passForm.confirmPassword} onChange={e => setP('confirmPassword', e.target.value)} required />
                  </div>
                  <button type="submit" disabled={savingPass} className="btn btn-primary" style={{ marginTop: 8 }}>
                    {savingPass ? 'Changing...' : 'Change Password'}
                  </button>
                </form>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
