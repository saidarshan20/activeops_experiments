import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle, Lock } from 'lucide-react';
import { authService } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import type { Role } from '../../types';
import styles from './AuthPages.module.css';

const MAX_ATTEMPTS = 5;
const PORTAL_ID_LENGTH = 6;

function getRolePath(role: Role): string {
  switch (role) {
    case 'admin':       return '/admin/employees';
    case 'employee':    return '/employee/profile';
    case 'leader':      return '/leader/dashboard';
    case 'super_admin': return '/super-admin/dashboard';
    default:            return '/';
  }
}

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [portalId, setPortalId]         = useState('');
  const [password, setPassword]         = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError]               = useState('');
  const [isLoading, setIsLoading]       = useState(false);
  const [attempts, setAttempts]         = useState(0);
  const [locked, setLocked]             = useState(false);

  const passwordRef = useRef<HTMLInputElement>(null);

  const isLocked       = locked || attempts >= MAX_ATTEMPTS;
  const portalIdValid  = /^\d{0,6}$/.test(portalId);
  const canSubmit      = portalId.length === PORTAL_ID_LENGTH && password.length >= 4 && !isLocked;

  function handlePortalIdChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value.replace(/\D/g, '').slice(0, PORTAL_ID_LENGTH);
    setPortalId(val);
    setError('');
    if (val.length === PORTAL_ID_LENGTH) passwordRef.current?.focus();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit || isLoading) return;

    setIsLoading(true);
    setError('');

    try {
      const { user, accessToken } = await authService.login(portalId, password);
      login(user, accessToken);
      navigate(getRolePath(user.role), { replace: true });
    } catch (err: unknown) {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      if (newAttempts >= MAX_ATTEMPTS) {
        setLocked(true);
        setError('Account locked after 5 failed attempts. Please contact IT support or reset your password.');
      } else {
        const remaining = MAX_ATTEMPTS - newAttempts;
        setError(
          err instanceof Error
            ? `${err.message} ${remaining} attempt${remaining !== 1 ? 's' : ''} remaining.`
            : 'Login failed. Please try again.'
        );
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      {/* Atmospheric background */}
      <div className={styles.bgGradient} aria-hidden="true" />
      <div className={styles.bgNoise}    aria-hidden="true" />

      <div className={styles.centerWrap}>
        {/* Logo / Brand */}
        <div className={styles.brand}>
          <div className={styles.brandMark}>
            <Lock size={20} />
          </div>
          <span className={styles.brandName}>ActiveOps</span>
        </div>

        <div className={`${styles.card} animate-fade-in`}>
          <div className={styles.cardHeader}>
            <h1 className={styles.title}>Welcome back</h1>
            <p className={styles.subtitle}>Sign in to your portal</p>
          </div>

          {/* Demo credentials hint */}
          <div className={styles.demoHint}>
            <span>Demo: <code>123456</code> (Admin) · <code>234567</code> (Employee) · <code>345678</code> (Leader) · <code>456789</code> (Super Admin) — any password ≥ 4 chars</span>
          </div>

          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            {/* Portal ID */}
            <div className={styles.field}>
              <label htmlFor="portal-id" className={styles.label}>Portal ID</label>
              <input
                id="portal-id"
                type="text"
                inputMode="numeric"
                pattern="\d*"
                placeholder="6-digit ID"
                value={portalId}
                onChange={handlePortalIdChange}
                className={`${styles.input} ${!portalIdValid || (portalId.length > 0 && portalId.length < PORTAL_ID_LENGTH) ? styles.inputWarn : ''}`}
                maxLength={PORTAL_ID_LENGTH}
                autoComplete="username"
                disabled={isLocked}
                autoFocus
              />
              <div className={styles.inputHint}>
                {portalId.length > 0 && (
                  <span className={styles.charCount}>{portalId.length}/{PORTAL_ID_LENGTH}</span>
                )}
              </div>
            </div>

            {/* Password */}
            <div className={styles.field}>
              <label htmlFor="password" className={styles.label}>Password</label>
              <div className={styles.inputWrap}>
                <input
                  id="password"
                  ref={passwordRef}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  className={styles.input}
                  autoComplete="current-password"
                  disabled={isLocked}
                />
                <button
                  type="button"
                  className={styles.eyeBtn}
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <div className={styles.forgotRow}>
                <Link to="/auth/forgot-password" className={styles.forgotLink}>Forgot password?</Link>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className={`${styles.errorBox} animate-fade-in`} role="alert">
                <AlertCircle size={15} />
                <span>{error}</span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className={styles.submitBtn}
              disabled={!canSubmit || isLoading}
              id="login-submit-btn"
            >
              {isLoading ? (
                <><span className={styles.btnSpinner} aria-hidden="true" /> Signing in…</>
              ) : isLocked ? (
                'Account Locked'
              ) : (
                'Sign in'
              )}
            </button>
          </form>
        </div>

        <p className={styles.footer}>
          ActiveOps · NTT Data Internal Portal
        </p>
      </div>
    </div>
  );
}
