import React, { useState } from 'react';
import { Briefcase, Calendar, Edit } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { MOCK_ALLOCATIONS } from '../../data/mockData';
import type { Allocation } from '../../types';
import styles from '../PageStyles.module.css';

export function AllocationsPage() {
  const [data] = useState<Allocation[]>(MOCK_ALLOCATIONS.slice(0, 3));

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>My Allocations</h2>
          <p className={styles.pageSubtitle}>Past and current project assignments</p>
        </div>
      </div>
      <div className={styles.timeline}>
        {data.map((a) => (
          <div key={a.id} className={styles.timelineItem}>
            <div className={styles.timelineDot}><Briefcase size={14}/></div>
            <div className={styles.timelineContent}>
              <p className={styles.timelineTitle}>{a.projectName}</p>
              <div className={styles.timelineMeta}>
                <span>{a.account}</span>
                <span>·</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Calendar size={12}/>
                  {new Date(a.startDate).toLocaleDateString('en-IN', { month:'short', year:'numeric' })}
                  {a.endDate && ` → ${new Date(a.endDate).toLocaleDateString('en-IN', { month:'short', year:'numeric' })}`}
                </span>
                <span>·</span>
                <span>{a.allocationPercentage}% allocation</span>
                <Badge variant={a.status} dot>{a.status}</Badge>
              </div>
              {a.status === 'active' && (
                <div style={{ marginTop: 8 }}>
                  <Button variant="ghost" size="sm" icon={<Edit size={12}/>}>Request Date Change</Button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
