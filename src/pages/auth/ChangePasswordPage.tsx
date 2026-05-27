import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react';
import { authService } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import styles from './AuthPages.module.css';

export function ChangePasswordPage() {
  const navigate = useNavigate();
  const { role } = useAuth();

  const [current, setCurrent]       = useState('');
  const [newPw, setNewPw]           = useState('');
  const [confirm, setConfirm]       = useState('');
  const [showCurrent, setShowCurrent]   = useState(false);
  const [showNew, setShowNew]           = useState(false);
  const [showConfirm, setShowConfirm]   = useState(false);
  const [error, setError]           = useState('');
  const [success, setSuccess]       = useState(false);
  const [isLoading, setIsLoading]   = useState(false);

  const mismatch  = confirm.length > 0 && newPw !== confirm;
  const same      = current.length > 0 && newPw.length > 0 && current === newPw;
  const canSubmit = current.length >= 4 && newPw.length >= 6 && newPw === confirm && !same;

  function getBackPath(): string {
    switch (role) {
      case 'admin':       return '/admin/profile';
      case 'employee':    return '/employee/profile';
      case 'leader':      return '/leader/profile';
      case 'super_admin': return '/super-admin/dashboard';
      default:            return '/';
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit || isLoading) return;
    setIsLoading(true);
    setError('');
    try {
      await authService.changePassword(current, newPw);
      setSuccess(true);
    } catch (ex: unknown) {
      setError(ex instanceof Error ? ex.message : 'Failed to change password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.bgGradient} aria-hidden="true" />
      <div className={styles.centerWrap}>
        <div className={`${styles.card} animate-fade-in`}>
          {success ? (
            <div className={styles.successBox}>
              <div className={styles.successIcon}><CheckCircle size={26} /></div>
              <p className={styles.successTitle}>Password changed!</p>
              <p className={styles.successMsg}>Your password has been updated successfully.</p>
              <button className={styles.submitBtn} style={{ marginTop: 8 }} onClick={() => navigate(getBackPath())}>
                Go back
              </button>
            </div>
          ) : (
            <>
              <div className={styles.cardHeader}>
                <h1 className={styles.title}>Change password</h1>
                <p className={styles.subtitle}>Update your account password</p>
              </div>

              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                {/* Current */}
                <div className={styles.field}>
                  <label htmlFor="cp-current" className={styles.label}>Current Password</label>
                  <div className={styles.inputWrap}>
                    <input id="cp-current" type={showCurrent ? 'text' : 'password'} placeholder="Your current password" value={current} onChange={(e) => { setCurrent(e.target.value); setError(''); }} className={styles.input} style={{ paddingRight: 44 }} autoFocus />
                    <button type="button" className={styles.eyeBtn} onClick={() => setShowCurrent(v => !v)} tabIndex={-1} aria-label="Toggle">{showCurrent ? <EyeOff size={16}/> : <Eye size={16}/>}</button>
                  </div>
                </div>

                {/* New */}
                <div className={styles.field}>
                  <label htmlFor="cp-new" className={styles.label}>New Password</label>
                  <div className={styles.inputWrap}>
                    <input id="cp-new" type={showNew ? 'text' : 'password'} placeholder="Min. 6 characters" value={newPw} onChange={(e) => { setNewPw(e.target.value); setError(''); }} className={`${styles.input} ${same ? styles.inputWarn : ''}`} style={{ paddingRight: 44 }} />
                    <button type="button" className={styles.eyeBtn} onClick={() => setShowNew(v => !v)} tabIndex={-1} aria-label="Toggle">{showNew ? <EyeOff size={16}/> : <Eye size={16}/>}</button>
                  </div>
                  {same && <span style={{ fontSize: 12, color: 'var(--color-danger)' }}>New password must differ from current.</span>}
                </div>

                {/* Confirm */}
                <div className={styles.field}>
                  <label htmlFor="cp-confirm" className={styles.label}>Confirm New Password</label>
                  <div className={styles.inputWrap}>
                    <input id="cp-confirm" type={showConfirm ? 'text' : 'password'} placeholder="Re-enter new password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={`${styles.input} ${mismatch ? styles.inputWarn : ''}`} style={{ paddingRight: 44 }} />
                    <button type="button" className={styles.eyeBtn} onClick={() => setShowConfirm(v => !v)} tabIndex={-1} aria-label="Toggle">{showConfirm ? <EyeOff size={16}/> : <Eye size={16}/>}</button>
                  </div>
                  {mismatch && <span style={{ fontSize: 12, color: 'var(--color-danger)' }}>Passwords do not match.</span>}
                </div>

                {error && (
                  <div className={`${styles.errorBox} animate-fade-in`} role="alert">
                    <AlertCircle size={15}/><span>{error}</span>
                  </div>
                )}

                <div style={{ display: 'flex', gap: 12 }}>
                  <button type="button" onClick={() => navigate(getBackPath())} style={{ flex: 1, padding: '12px', background: 'transparent', border: '1px solid var(--color-gunmetal)', borderRadius: 'var(--radius-button)', color: 'var(--color-ash-text)', fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-body)', cursor: 'pointer', transition: 'all 0.2s' }}>
                    Cancel
                  </button>
                  <button type="submit" className={styles.submitBtn} style={{ flex: 2 }} disabled={!canSubmit || isLoading}>
                    {isLoading ? <><span className={styles.btnSpinner}/> Updating…</> : 'Update password'}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
