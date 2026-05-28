'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      setError('Please enter both username and password');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        router.push('/admin/dashboard');
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.orb1}></div>
      <div className={styles.orb2}></div>

      <div className={styles.card}>
        <div className={styles.logoArea}>
          <div className={styles.logoIcon}><i className="uil uil-star"></i></div>
          <h1 className={styles.logoText}>Ceylon<span className={styles.logoAccent}>Fest</span></h1>
          <p className={styles.logoSub}>Admin Panel</p>
        </div>

        <div className={styles.divider}></div>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="admin-username">Username</label>
            <div className={styles.inputWrapper}>
              <span className={styles.inputIcon}><i className="uil uil-user"></i></span>
              <input
                id="admin-username"
                type="text"
                className={`form-input ${styles.paddedInput}`}
                placeholder="Enter admin username"
                value={form.username}
                onChange={e => setForm(p => ({ ...p, username: e.target.value }))}
                autoComplete="username"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="admin-password">Password</label>
            <div className={styles.inputWrapper}>
              <span className={styles.inputIcon}><i className="uil uil-lock"></i></span>
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                className={`form-input ${styles.paddedInput} ${styles.passwordInput}`}
                placeholder="Enter admin password"
                value={form.password}
                onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                autoComplete="current-password"
              />
              <button
                type="button"
                className={styles.showPassBtn}
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <i className={`uil ${showPassword ? 'uil-eye-slash' : 'uil-eye'}`}></i>
              </button>
            </div>
          </div>

          {error && (
            <div className={styles.errorMsg}>
              <i className="uil uil-exclamation-triangle"></i> {error}
            </div>
          )}

          <button type="submit" className={styles.loginBtn} disabled={loading}>
            {loading ? (
              <><div className={styles.btnSpinner}></div><span>Signing in...</span></>
            ) : (
              <><span>Sign In</span>
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/>
                </svg>
              </>
            )}
          </button>
        </form>

        <div className={styles.hint}>
          <p>Default credentials: <code>admin</code> / <code>admin123</code></p>
        </div>

        <a href="/" className={styles.backLink}>← Back to Website</a>
      </div>
    </div>
  );
}
