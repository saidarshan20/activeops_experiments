import React, { useState } from 'react';
import { UserPlus, Shield, Users } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';
import type { Role } from '../../types';
import styles from '../PageStyles.module.css';

const ROLE_CARDS = [
  { role: 'admin' as Role,       label: 'Admin',       desc: 'Full employee, requirement, and allocation management.', icon: <Shield size={20}/> },
  { role: 'employee' as Role,    label: 'Employee',    desc: 'Personal profile, certifications, and allocation view.',  icon: <Users size={20}/> },
  { role: 'leader' as Role,      label: 'Leader',      desc: 'Dashboard, bench and proposal insights.',                icon: <Users size={20}/> },
  { role: 'super_admin' as Role, label: 'Super Admin', desc: 'Full portal access and user provisioning.',              icon: <Shield size={20}/> },
];

export function SuperAdminDashboard() {
  const { user, role, switchRole } = useAuth();
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>Super Admin Dashboard</h2>
          <p className={styles.pageSubtitle}>Full portal access · Role switching · User provisioning</p>
        </div>
        <Button variant="pill" size="sm" icon={<UserPlus size={14}/>} onClick={() => setShowCreate(v=>!v)}>Create User</Button>
      </div>

      {showCreate && (
        <div className={styles.sectionCard}>
          <p className={styles.sectionTitle} style={{ fontSize: 16, marginBottom: 16 }}>Provision New User</p>
          <div className={styles.formGrid}>
            <div className={styles.field}><label className={styles.fieldLabel}>Full Name</label><input className={styles.fieldInput} placeholder="Full name" /></div>
            <div className={styles.field}><label className={styles.fieldLabel}>Email</label><input className={styles.fieldInput} placeholder="user@nttdata.com" type="email" /></div>
            <div className={styles.field}><label className={styles.fieldLabel}>Portal ID</label><input className={styles.fieldInput} placeholder="6-digit ID" maxLength={6} /></div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Role</label>
              <select className={styles.fieldInput}>
                {ROLE_CARDS.map(r => <option key={r.role} value={r.role}>{r.label}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <Button variant="ghost" size="sm" onClick={() => setShowCreate(false)}>Cancel</Button>
            <Button variant="pill" size="sm" onClick={() => setShowCreate(false)}>Create User</Button>
          </div>
        </div>
      )}

      <p className={styles.sectionTitle} style={{ fontSize: 16 }}>Switch Portal View</p>
      <div className={styles.dashGrid}>
        {ROLE_CARDS.map((rc) => (
          <div
            key={rc.role}
            className={styles.statCard}
            style={{ cursor: 'pointer', borderColor: role === rc.role ? 'rgba(107,98,242,0.4)' : undefined }}
            onClick={() => switchRole(rc.role)}
          >
            <div className={styles.statIcon}>{rc.icon}</div>
            <span className={styles.statValue} style={{ fontSize: 18 }}>{rc.label}</span>
            <span className={styles.statLabel}>{rc.desc}</span>
            {role === rc.role && <span style={{ fontSize: 11, color: 'var(--color-interactive-glow)', fontWeight: 500 }}>● Currently viewing</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
