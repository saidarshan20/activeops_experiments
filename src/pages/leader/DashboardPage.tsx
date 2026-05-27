import React, { useState } from 'react';
import { Users, FileText, TrendingUp, Briefcase } from 'lucide-react';
import { MOCK_EMPLOYEES, MOCK_REQUIREMENTS, MOCK_PROPOSALS } from '../../data/mockData';
import styles from '../PageStyles.module.css';

const PERIODS = ['MTD', 'QTD', 'YTD'] as const;

export function DashboardPage() {
  const [period, setPeriod] = useState<typeof PERIODS[number]>('MTD');

  const stats = [
    { icon: <Users size={18}/>,    value: MOCK_EMPLOYEES.filter(e=>e.status==='bench').length,  label: 'On Bench',        delta: '+2 this month' },
    { icon: <FileText size={18}/>, value: MOCK_REQUIREMENTS.filter(r=>r.status==='open').length,  label: 'Open Requirements', delta: '3 high priority' },
    { icon: <Briefcase size={18}/>,value: MOCK_PROPOSALS.filter(p=>['screening','interview','offered'].includes(p.status)).length, label: 'Active Proposals', delta: '1 offer extended' },
    { icon: <TrendingUp size={18}/>,value: `${Math.round((MOCK_EMPLOYEES.filter(e=>e.status==='active').length/MOCK_EMPLOYEES.length)*100)}%`, label: 'Utilization', delta: 'vs 72% last month' },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>Dashboard</h2>
          <p className={styles.pageSubtitle}>Active requirements & resource overview</p>
        </div>
        <div className={styles.tabGroup}>
          {PERIODS.map((p) => (
            <button key={p} className={`${styles.tab} ${period===p ? styles.tabActive : ''}`} onClick={() => setPeriod(p)}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.statsRow}>
        {stats.map((s) => (
          <div key={s.label} className={styles.statCard}>
            <div className={styles.statIcon}>{s.icon}</div>
            <span className={styles.statValue}>{s.value}</span>
            <span className={styles.statLabel}>{s.label}</span>
            <span className={styles.statDelta}>{s.delta}</span>
          </div>
        ))}
      </div>

      {/* Bench breakdown */}
      <div className={styles.sectionCard}>
        <p className={styles.sectionTitle}>Bench Resources</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {MOCK_EMPLOYEES.filter(e => e.status === 'bench').map((emp) => (
            <div key={emp.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
              <div className={styles.nameCell}>
                <div className={styles.nameAvatar}>{emp.name.charAt(0)}</div>
                <div>
                  <p className={styles.namePrimary}>{emp.name}</p>
                  <p className={styles.nameSecondary}>{emp.designation}</p>
                </div>
              </div>
              <div className={styles.pillGroup}>
                {emp.skills.slice(0, 2).map(s => <span key={s} className={styles.skillPill}>{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
