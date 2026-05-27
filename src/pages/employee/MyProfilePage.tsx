import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Key, Edit, Clock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import styles from '../PageStyles.module.css';

export function MyProfilePage() {
  const { user } = useAuth();
  const [editMode, setEditMode] = useState(false);

  const fields = [
    { label: 'Full Name',    value: user?.name,        editable: false },
    { label: 'Portal ID',   value: user?.portalId,    editable: false },
    { label: 'Email',       value: user?.email,        editable: false },
    { label: 'Department',  value: user?.department ?? 'Engineering', editable: false },
    { label: 'Designation', value: user?.designation ?? 'Software Engineer', editable: false },
    { label: 'Phone',       value: '+91 98001 23456',  editable: true  },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>My Profile</h2>
          <p className={styles.pageSubtitle}>View and manage your personal information</p>
        </div>
        <div className={styles.headerActions}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Clock size={14} style={{ color: 'var(--color-warning)' }} />
            <span style={{ fontSize: 13, color: 'var(--color-warning)' }}>1 pending change</span>
          </div>
          <Button variant="ghost" size="sm" icon={<Edit size={14}/>} onClick={() => setEditMode(v=>!v)}>
            {editMode ? 'Cancel' : 'Request Edit'}
          </Button>
          <Link to="/auth/change-password">
            <Button variant="pill" size="sm" icon={<Key size={14}/>}>Change Password</Button>
          </Link>
        </div>
      </div>

      <div className={styles.profileGrid}>
        <div className={styles.profileCard}>
          <div className={styles.profileAvatarLg}>{user?.name?.charAt(0) ?? 'U'}</div>
          <div>
            <p className={styles.profileName}>{user?.name}</p>
            <p className={styles.profileDesig}>{user?.designation}</p>
          </div>
          <Badge variant="active" dot>Active</Badge>
        </div>

        <div className={styles.sectionCard}>
          <p className={styles.sectionTitle}>Personal Details</p>
          {editMode && (
            <div style={{ background: 'var(--color-interactive-glow-dim)', border: '1px solid rgba(107,98,242,0.3)', borderRadius: 10, padding: '10px 14px', marginBottom: 20, fontSize: 13, color: 'var(--color-interactive-glow)' }}>
              Editable fields will create a pending approval request. Non-editable fields require HR support.
            </div>
          )}
          <div className={styles.detailGrid}>
            {fields.map((f) => (
              <div key={f.label} className={styles.detailItem}>
                <span className={styles.detailLabel}>{f.label}</span>
                {editMode && f.editable ? (
                  <input className={styles.fieldInput} defaultValue={f.value} style={{ marginTop: 2 }} />
                ) : (
                  <span className={styles.detailValue}>{f.value ?? '—'}</span>
                )}
              </div>
            ))}
          </div>
          {editMode && (
            <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
              <Button variant="ghost" size="sm" onClick={() => setEditMode(false)}>Cancel</Button>
              <Button variant="pill" size="sm" onClick={() => setEditMode(false)}>Submit for Approval</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
