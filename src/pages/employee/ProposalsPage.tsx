import React, { useState } from 'react';
import { Badge } from '../../components/ui/Badge';
import { MOCK_PROPOSALS } from '../../data/mockData';
import type { Proposal } from '../../types';
import styles from '../PageStyles.module.css';

export function ProposalsPage() {
  const [data] = useState<Proposal[]>(MOCK_PROPOSALS.slice(0, 3));
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h2 className={styles.pageTitle}>My Proposals</h2>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {data.map((p) => (
          <div key={p.id} className={styles.sectionCard} style={{ padding: '18px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <span className={styles.sectionTitle} style={{ fontSize: 16, marginBottom: 0 }}>{p.position}</span>
              <Badge variant={p.status} dot>{p.status.charAt(0).toUpperCase()+p.status.slice(1)}</Badge>
            </div>
            <div style={{ display: 'flex', gap: 16, fontSize: 13, color: 'var(--color-slate-text)' }}>
              <span>{p.account}</span>
              <span>·</span>
              <span>Submitted {new Date(p.submittedDate).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric'})}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
