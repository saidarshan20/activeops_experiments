import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, CheckCircle } from 'lucide-react';
import { authService } from '../../services/authService';
import styles from './AuthPages.module.css';

export function ForgotPasswordPage() {
  const [email, setEmail]         = useState('');
  const [error, setError]         = useState('');
  const [success, setSuccess]     = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  function validateEmail(val: string): string {
    if (!val) return 'Email is required.';
    if (val.includes(' ')) return 'Email must not contain spaces.';
    if (!val.endsWith('@nttdata.com')) return 'Email must be an @nttdata.com address.';
    return '';
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) { setError(err); return; }

    setIsLoading(true);
    setError('');
    try {
      await authService.forgotPassword(email);
      setSuccess(true);
    } catch (ex: unknown) {
      setError(ex instanceof Error ? ex.message : 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.bgGradient} aria-hidden="true" />
      <div className={styles.bgNoise}    aria-hidden="true" />

      <div className={styles.centerWrap}>
        <div className={`${styles.card} animate-fade-in`}>
          <Link to="/auth/login" className={styles.backLink}>
            <ArrowLeft size={14} /> Back to login
          </Link>

          {success ? (
            <div className={styles.successBox}>
              <div className={styles.successIcon}><CheckCircle size={26} /></div>
              <p className={styles.successTitle}>Check your inbox</p>
              <p className={styles.successMsg}>
                A password reset link was sent to <strong>{email}</strong>.<br />
                It expires in 30 minutes.
              </p>
              <Link to="/auth/login" className={styles.forgotLink} style={{ marginTop: 8 }}>Return to login</Link>
            </div>
          ) : (
            <>
              <div className={styles.cardHeader}>
                <h1 className={styles.title}>Reset password</h1>
                <p className={styles.subtitle}>Enter your NTT Data email to receive a reset link</p>
              </div>
              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.field}>
                  <label htmlFor="reset-email" className={styles.label}>Email Address</label>
                  <div className={styles.inputWrap}>
                    <input
                      id="reset-email"
                      type="email"
                      placeholder="you@nttdata.com"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value.trim()); setError(''); }}
                      className={`${styles.input} ${error ? styles.inputWarn : ''}`}
                      autoComplete="email"
                      autoFocus
                    />
                    <Mail size={16} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-slate-text)', pointerEvents: 'none' }} />
                  </div>
                  {error && <span style={{ fontSize: 12, color: 'var(--color-danger)' }}>{error}</span>}
                </div>
                <button type="submit" className={styles.submitBtn} disabled={!email || isLoading}>
                  {isLoading ? <><span className={styles.btnSpinner} /> Sending…</> : 'Send reset link'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
