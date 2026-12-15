import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useSeo } from '../hooks/useSeo';
import { api } from '../services/api';
import './AuthPage.css';

export default function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register, claimAdmin, isAuthenticated, isAdmin, loading } = useAuth();
  const { showToast } = useToast();

  useSeo({
    title: 'Sign In & Register | ASAP Holidays',
    description: 'Access your ASAP Holidays customer dashboard, saved trips, booking requests, or administrator workspace.',
  });

  const [mode, setMode] = useState('login'); // login | register | claim-admin
  const [adminStatus, setAdminStatus] = useState({ adminClaimed: true, envPasscodeConfigured: false });
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getAdminStatus()
      .then((res) => setAdminStatus(res))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      const target = location.state?.from || (isAdmin ? '/admin' : '/dashboard');
      navigate(target, { replace: true });
    }
  }, [isAuthenticated, isAdmin, navigate, location.state]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (mode === 'login') {
        const user = await login({ email: form.email.trim(), password: form.password });
        showToast(`Welcome back, ${user.name}!`, 'success');
        navigate(user.role === 'admin' ? '/admin' : '/dashboard');
      } else if (mode === 'register') {
        const user = await register({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          password: form.password,
        });
        showToast('Account created! Welcome to ASAP Holidays.', 'success');
        navigate(user.role === 'admin' ? '/admin' : '/dashboard');
      } else if (mode === 'claim-admin') {
        await claimAdmin({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
        });
        showToast('Administrator access claimed successfully.', 'success');
        navigate('/admin');
      }
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    }
  };

  return (
    <div className="auth-page asap-section">
      <div className="asap-container">
        <div className="auth-card">
          <div className="auth-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={mode === 'login' ? 'is-active' : ''}
              onClick={() => {
                setMode('login');
                setError('');
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              className={mode === 'register' ? 'is-active' : ''}
              onClick={() => {
                setMode('register');
                setError('');
              }}
            >
              Create Account
            </button>
            {!adminStatus.adminClaimed && !adminStatus.envPasscodeConfigured && (
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'claim-admin'}
                className={mode === 'claim-admin' ? 'is-active' : ''}
                onClick={() => {
                  setMode('claim-admin');
                  setError('');
                }}
              >
                First-Run Admin Setup
              </button>
            )}
          </div>

          <div className="auth-body">
            <h1>
              {mode === 'login'
                ? 'Sign in to ASAP Holidays'
                : mode === 'register'
                ? 'Create your traveller account'
                : 'Claim Initial Administrator Account'}
            </h1>
            <p className="auth-subtitle">
              {mode === 'login'
                ? 'Track booking requests, custom trip quotes, and saved wishlist itineraries.'
                : mode === 'register'
                ? 'Save custom trips across sessions and manage all holiday enquiries in one place.'
                : 'Set up the first administrator credentials for this ASAP Holidays workspace. This one-time setup locks automatically once claimed.'}
            </p>

            {adminStatus.staticMode && (
              <div className="enquiry-form-error" role="status" style={{ marginBottom: '14px', background: '#fff7ed', borderColor: '#fed7aa', color: '#9a3412' }}>
                Running in static preview mode without a backend server. Account sign-in requires the Node/Express server; trip planning, wishlist, and enquiries remain usable locally.
              </div>
            )}

            {error && (
              <div className="enquiry-form-error" role="alert" style={{ marginBottom: '14px' }}>
                {error}
              </div>
            )}

            <form className="auth-form" onSubmit={handleSubmit}>
              {mode !== 'login' && (
                <label className="enquiry-field">
                  <span>Full Name *</span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your full name"
                    required
                  />
                </label>
              )}

              <label className="enquiry-field">
                <span>Email Address *</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </label>

              {mode === 'register' && (
                <label className="enquiry-field">
                  <span>Phone / WhatsApp</span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+91 98200 12345"
                  />
                </label>
              )}

              <label className="enquiry-field">
                <span>{mode === 'claim-admin' ? 'Admin Password (min 8 characters) *' : 'Password *'}</span>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  placeholder={mode === 'login' ? 'Enter your password' : 'Create a strong password'}
                  required
                />
              </label>

              <button type="submit" className="asap-btn asap-btn--primary" disabled={loading}>
                {loading
                  ? 'Please wait...'
                  : mode === 'login'
                  ? 'Sign In'
                  : mode === 'register'
                  ? 'Create Account'
                  : 'Claim Admin Access'}
              </button>
            </form>

            <div className="auth-security-note">
              <ShieldCheck size={16} />
              <span>
                Passwords are hashed with scrypt on the server and session tokens remain strictly in memory.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
