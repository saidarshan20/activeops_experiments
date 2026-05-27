import React, { useState } from 'react';
import { DataTable } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import { MOCK_TRAININGS } from '../../data/mockData';
import type { Training } from '../../types';
import styles from '../PageStyles.module.css';

export function TrainingPage() {
  const [data] = useState<Training[]>(MOCK_TRAININGS);
  const columns = [
    { key: 'employeeName', header: 'Employee',       sortable: true },
    { key: 'name',         header: 'Certification',  sortable: true },
    { key: 'issuer',       header: 'Issuer',         sortable: true },
    { key: 'completedDate',header: 'Completed', sortable: true,
      render: (val: unknown) => new Date(String(val)).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })
    },
    { key: 'expiryDate', header: 'Expires', sortable: true,
      render: (val: unknown) => val ? new Date(String(val)).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }) : '—'
    },
    { key: 'status', header: 'Status', sortable: true,
      render: (val: unknown) => <Badge variant={val as Training['status']} dot>{String(val)}</Badge>
    },
  ];
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>Training & Certifications</h2>
          <p className={styles.pageSubtitle}>{data.filter(t=>t.status==='valid').length} valid · {data.filter(t=>t.status==='expired').length} expired</p>
        </div>
      </div>
      <DataTable columns={columns as Parameters<typeof DataTable>[0]['columns']} data={data} keyField="id" searchPlaceholder="Search certifications…" />
    </div>
  );
}
