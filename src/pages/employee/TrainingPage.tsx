import React, { useState } from 'react';
import { Plus, Upload } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { MOCK_TRAININGS } from '../../data/mockData';
import type { Training } from '../../types';
import styles from '../PageStyles.module.css';

export function TrainingPage() {
  const [data] = useState<Training[]>(MOCK_TRAININGS.slice(0, 3));
  const [showAdd, setShowAdd] = useState(false);
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h2 className={styles.pageTitle}>Training & Certifications</h2>
        <div className={styles.headerActions}>
          <Button variant="ghost" size="sm" icon={<Upload size={14}/>}>Upload Certificate</Button>
          <Button variant="pill" size="sm" icon={<Plus size={14}/>} onClick={() => setShowAdd(v=>!v)}>Add Entry</Button>
        </div>
      </div>

      {showAdd && (
        <div className={styles.sectionCard}>
          <p className={styles.sectionTitle} style={{ marginBottom: 16, fontSize: 16 }}>New Certification</p>
          <div className={styles.formGrid}>
            <div className={styles.field}><label className={styles.fieldLabel}>Certification Name</label><input className={styles.fieldInput} placeholder="e.g. AWS Solutions Architect" /></div>
            <div className={styles.field}><label className={styles.fieldLabel}>Issuer</label><input className={styles.fieldInput} placeholder="e.g. Amazon" /></div>
            <div className={styles.field}><label className={styles.fieldLabel}>Completed Date</label><input className={styles.fieldInput} type="date" /></div>
            <div className={styles.field}><label className={styles.fieldLabel}>Expiry Date (optional)</label><input className={styles.fieldInput} type="date" /></div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <Button variant="ghost" size="sm" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button variant="pill" size="sm" onClick={() => setShowAdd(false)}>Submit</Button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {data.map((t) => (
          <div key={t.id} className={styles.sectionCard} style={{ padding: '16px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontWeight: 500, color: 'var(--color-ghost-white)', marginBottom: 4 }}>{t.name}</p>
                <p style={{ fontSize: 13, color: 'var(--color-slate-text)' }}>
                  {t.issuer} · Completed {new Date(t.completedDate).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric'})}
                  {t.expiryDate && ` · Expires ${new Date(t.expiryDate).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric'})}`}
                </p>
              </div>
              <Badge variant={t.status} dot>{t.status}</Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
