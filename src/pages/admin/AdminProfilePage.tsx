import React from 'react';
import { Link } from 'react-router-dom';
import { Key, Edit } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import styles from '../PageStyles.module.css';

export function AdminProfilePage() {
  const { user } = useAuth();
  const fields = [
    { label: 'Full Name',    value: user?.name },
    { label: 'Portal ID',   value: user?.portalId },
    { label: 'Email',       value: user?.email },
    { label: 'Department',  value: user?.department ?? '—' },
    { label: 'Designation', value: user?.designation ?? '—' },
    { label: 'Phone',       value: user?.phone ?? '—' },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h2 className={styles.pageTitle}>My Profile</h2>
        <div className={styles.headerActions}>
          <Button variant="ghost" size="sm" icon={<Edit size={14}/>}>Edit Profile</Button>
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
        </div>

        <div className={styles.sectionCard}>
          <p className={styles.sectionTitle}>Account Details</p>
          <div className={styles.detailGrid}>
            {fields.map((f) => (
              <div key={f.label} className={styles.detailItem}>
                <span className={styles.detailLabel}>{f.label}</span>
                <span className={styles.detailValue}>{f.value ?? '—'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
