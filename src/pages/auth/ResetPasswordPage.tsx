import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react';
import { authService } from '../../services/authService';
import styles from './AuthPages.module.css';

function getPasswordStrength(pw: string): { level: number; label: string; color: string } {
  if (pw.length === 0) return { level: 0, label: '', color: 'transparent' };
  if (pw.length < 6)   return { level: 1, label: 'Too short', color: 'var(--color-danger)' };
  const has = (r: RegExp) => r.test(pw);
  const score =
    (has(/[A-Z]/) ? 1 : 0) +
    (has(/[0-9]/) ? 1 : 0) +
    (has(/[^A-Za-z0-9]/) ? 1 : 0) +
    (pw.length >= 10 ? 1 : 0);
  if (score <= 1) return { level: 2, label: 'Weak', color: 'var(--color-warning)' };
  if (score <= 2) return { level: 3, label: 'Fair', color: '#fbbf24' };
  if (score <= 3) return { level: 4, label: 'Good', color: 'var(--color-info)' };
  return { level: 5, label: 'Strong', color: 'var(--color-success)' };
}

export function ResetPasswordPage() {
  const [params]      = useSearchParams();
  const token         = params.get('token') ?? '';

  const [pw, setPw]               = useState('');
  const [confirm, setConfirm]     = useState('');
  const [showPw, setShowPw]       = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError]         = useState('');
  const [success, setSuccess]     = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const strength  = getPasswordStrength(pw);
  const mismatch  = confirm.length > 0 && pw !== confirm;
  const canSubmit = pw.length >= 6 && pw === confirm && !isLoading;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    if (!token) { setError('Invalid or expired reset link. Please request a new one.'); return; }

    setIsLoading(true);
    setError('');
    try {
      await authService.resetPassword(token, pw);
      setSuccess(true);
    } catch (ex: unknown) {
      setError(ex instanceof Error ? ex.message : 'Reset failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  if (!token && !success) {
    return (
      <div className={styles.page}>
        <div className={styles.bgGradient} aria-hidden="true" />
        <div className={styles.centerWrap}>
          <div className={`${styles.card} animate-fade-in`}>
            <div className={styles.errorBox} role="alert">
              <AlertCircle size={15} />
              <span>This reset link is invalid or has expired. <Link to="/auth/forgot-password" style={{ color: 'inherit', textDecoration: 'underline' }}>Request a new one</Link>.</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.bgGradient} aria-hidden="true" />
      <div className={styles.bgNoise}    aria-hidden="true" />

      <div className={styles.centerWrap}>
        <div className={`${styles.card} animate-fade-in`}>
          {success ? (
            <div className={styles.successBox}>
              <div className={styles.successIcon}><CheckCircle size={26} /></div>
              <p className={styles.successTitle}>Password updated!</p>
              <p className={styles.successMsg}>Your password was reset successfully.</p>
              <Link to="/auth/login" className={styles.submitBtn} style={{ marginTop: 8, textDecoration: 'none', display: 'inline-flex', justifyContent: 'center' }}>
                Go to login
              </Link>
            </div>
          ) : (
            <>
              <div className={styles.cardHeader}>
                <h1 className={styles.title}>Set new password</h1>
                <p className={styles.subtitle}>Choose a strong password for your account</p>
              </div>

              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.field}>
                  <label htmlFor="new-pw" className={styles.label}>New Password</label>
                  <div className={styles.inputWrap}>
                    <input
                      id="new-pw"
                      type={showPw ? 'text' : 'password'}
                      placeholder="Min. 6 characters"
                      value={pw}
                      onChange={(e) => { setPw(e.target.value); setError(''); }}
                      className={styles.input}
                      style={{ paddingRight: 44 }}
                      autoFocus
                    />
                    <button type="button" className={styles.eyeBtn} onClick={() => setShowPw((v) => !v)} aria-label="Toggle password visibility" tabIndex={-1}>
                      {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {pw.length > 0 && (
                    <>
                      <div className={styles.strengthBar}>
                        <div className={styles.strengthFill} style={{ width: `${(strength.level / 5) * 100}%`, background: strength.color }} />
                      </div>
                      <span className={styles.strengthText} style={{ color: strength.color }}>{strength.label}</span>
                    </>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="confirm-pw" className={styles.label}>Confirm Password</label>
                  <div className={styles.inputWrap}>
                    <input
                      id="confirm-pw"
                      type={showConfirm ? 'text' : 'password'}
                      placeholder="Re-enter your password"
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      className={`${styles.input} ${mismatch ? styles.inputWarn : ''}`}
                      style={{ paddingRight: 44 }}
                    />
                    <button type="button" className={styles.eyeBtn} onClick={() => setShowConfirm((v) => !v)} aria-label="Toggle confirm visibility" tabIndex={-1}>
                      {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {mismatch && <span style={{ fontSize: 12, color: 'var(--color-danger)' }}>Passwords do not match.</span>}
                </div>

                {error && (
                  <div className={`${styles.errorBox} animate-fade-in`} role="alert">
                    <AlertCircle size={15} /><span>{error}</span>
                  </div>
                )}

                <button type="submit" className={styles.submitBtn} disabled={!canSubmit}>
                  {isLoading ? <><span className={styles.btnSpinner} /> Updating…</> : 'Update password'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
