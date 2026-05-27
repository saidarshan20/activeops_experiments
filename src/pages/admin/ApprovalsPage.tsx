import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { MOCK_APPROVALS } from '../../data/mockData';
import type { ApprovalRequest } from '../../types';
import styles from '../PageStyles.module.css';

const TYPE_LABELS: Record<ApprovalRequest['type'], string> = {
  profile_edit:    'Profile Edit',
  allocation_date: 'Allocation Date',
  certification:   'Certification',
  other:           'Other',
};

export function ApprovalsPage() {
  const [data, setData] = useState<ApprovalRequest[]>(MOCK_APPROVALS);
  const [selected, setSelected] = useState<ApprovalRequest[]>([]);

  function approve(id: string) {
    setData((d) => d.map((a) => a.id === id ? { ...a, status: 'approved' } : a));
  }
  function reject(id: string) {
    setData((d) => d.map((a) => a.id === id ? { ...a, status: 'rejected', rejectReason: 'Rejected by admin.' } : a));
  }

  const pending = data.filter(a => a.status === 'pending');

  const columns = [
    { key: 'requestedBy',  header: 'Requested By', sortable: true,
      render: (_: unknown, row: ApprovalRequest) => (
        <div className={styles.nameCell}>
          <div className={styles.nameAvatar}>{row.requestedBy.charAt(0)}</div>
          <span className={styles.namePrimary}>{row.requestedBy}</span>
        </div>
      )
    },
    { key: 'type',         header: 'Type', sortable: true,
      render: (val: unknown) => TYPE_LABELS[val as ApprovalRequest['type']] ?? String(val)
    },
    { key: 'description',  header: 'Description' },
    { key: 'submittedDate',header: 'Submitted', sortable: true,
      render: (val: unknown) => new Date(String(val)).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric'})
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
          <h2 className={styles.pageTitle}>Approvals</h2>
          <p className={styles.pageSubtitle}>{pending.length} pending</p>
        </div>
        {selected.filter(s=>s.status==='pending').length > 0 && (
          <div className={styles.headerActions}>
            <Button variant="ghost" size="sm" icon={<Check size={14}/>} onClick={() => selected.forEach(s=>approve(s.id))}>
              Approve All ({selected.filter(s=>s.status==='pending').length})
            </Button>
            <Button variant="danger" size="sm" icon={<X size={14}/>} onClick={() => selected.forEach(s=>reject(s.id))}>
              Reject All
            </Button>
          </div>
        )}
      </div>
      <DataTable columns={columns as Parameters<typeof DataTable>[0]['columns']} data={data} keyField="id" selectable onSelectionChange={setSelected} searchPlaceholder="Search approvals…"
        actions={(row) => row.status === 'pending' ? (
          <div className={styles.rowActions}>
            <Button variant="ghost" size="sm" icon={<Check size={13}/>} onClick={() => approve(row.id)}>Approve</Button>
            <Button variant="danger" size="sm" icon={<X size={13}/>} onClick={() => reject(row.id)}>Reject</Button>
          </div>
        ) : null}
      />
    </div>
  );
}
