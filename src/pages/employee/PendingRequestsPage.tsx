import React, { useState } from 'react';
import { MOCK_APPROVALS } from '../../data/mockData';
import { Badge } from '../../components/ui/Badge';
import { DataTable } from '../../components/ui/DataTable';
import type { ApprovalRequest } from '../../types';
import styles from '../PageStyles.module.css';

export function PendingRequestsPage() {
  const [data] = useState<ApprovalRequest[]>(MOCK_APPROVALS.filter(a => a.requestedById === 'e2' || true));
  const columns = [
    { key: 'type', header: 'Type', sortable: true,
      render: (val: unknown) => String(val).replace('_', ' ').replace(/\b\w/g, c=>c.toUpperCase())
    },
    { key: 'description', header: 'Description' },
    { key: 'submittedDate', header: 'Submitted', sortable: true,
      render: (val: unknown) => new Date(String(val)).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })
    },
    { key: 'status', header: 'Status', sortable: true,
      render: (val: unknown, row: ApprovalRequest) => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Badge variant={val as ApprovalRequest['status']} dot>{String(val)}</Badge>
          {row.rejectReason && <span style={{ fontSize: 11, color: 'var(--color-slate-text)' }}>{row.rejectReason}</span>}
        </div>
      )
    },
  ];
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>Pending Requests</h2>
          <p className={styles.pageSubtitle}>Track your submitted change requests</p>
        </div>
      </div>
      <DataTable columns={columns as Parameters<typeof DataTable>[0]['columns']} data={data} keyField="id" emptyMessage="No pending requests." />
    </div>
  );
}
