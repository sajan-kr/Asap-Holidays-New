import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Mail, Phone, User, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useScrollLock } from '../hooks/useScrollLock';
import AsapLogo from '../assets/AsapLogo';
import './LoginModal.css';

export default function LoginModal({ open, onClose }) {
  const { login, register, loading } = useAuth();
  const { showToast } = useToast();

  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const resetFields = () => {
    setError('');
    setPassword('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (mode === 'login') {
        const loggedUser = await login({ email: email.trim(), password });
        showToast(`Welcome back, ${loggedUser.name}!`, 'success');
      } else {
        if (!name.trim()) {
          setError('Please enter your full name.');
          return;
        }
        const createdUser = await register({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          password,
        });
        showToast(`Account created for ${createdUser.name}!`, 'success');
      }
      resetFields();
      onClose();
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    }
  };

  return (
    <div
      className="login-modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="login-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-modal-title"
      >
        <div className="login-modal-header">
          <AsapLogo theme="light" size="sm" />
          <button
            type="button"
            className="login-modal-close"
            onClick={onClose}
            aria-label="Close login modal"
          >
            <X size={20} />
          </button>
        </div>

        <h2 id="login-modal-title" className="login-modal-title">
          {mode === 'login' ? 'Sign in to ASAP Holidays' : 'Create your traveller account'}
        </h2>
        <p className="login-modal-sub">
          Access saved wishlists, custom itinerary quotes, and booking requests.
        </p>

        <div className="login-modal-tabs" role="tablist">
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
            Login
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
            Sign Up
          </button>
        </div>

        {error && (
          <div className="login-modal-error" role="alert">
            {error}
          </div>
        )}

        <form className="login-modal-form" onSubmit={handleSubmit}>
          {mode === 'register' && (
            <>
              <label className="login-modal-field">
                <span>Full Name</span>
                <div className="login-modal-input-wrap">
                  <User size={16} aria-hidden="true" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Sharma"
                    required
                  />
                </div>
              </label>

              <label className="login-modal-field">
                <span>Phone Number</span>
                <div className="login-modal-input-wrap">
                  <Phone size={16} aria-hidden="true" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98200 12345"
                  />
                </div>
              </label>
            </>
          )}

          <label className="login-modal-field">
            <span>Email Address</span>
            <div className="login-modal-input-wrap">
              <Mail size={16} aria-hidden="true" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>
          </label>

          <label className="login-modal-field">
            <span>Password</span>
            <div className="login-modal-input-wrap">
              <Lock size={16} aria-hidden="true" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === 'register' ? 'Minimum 6 characters' : 'Enter your password'}
                minLength={6}
                required
              />
            </div>
          </label>

          <button
            type="submit"
            className="asap-btn asap-btn--primary login-modal-submit"
            disabled={loading}
          >
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="login-modal-footer">
          <span>Need admin portal access or full account options?</span>
          <Link to="/login" onClick={onClose}>
            Open full sign-in page →
          </Link>
        </div>
      </div>
    </div>
  );
}
