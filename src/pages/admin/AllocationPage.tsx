import React, { useState } from 'react';
import { Edit } from 'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { MOCK_ALLOCATIONS } from '../../data/mockData';
import type { Allocation } from '../../types';
import styles from '../PageStyles.module.css';

export function AllocationPage() {
  const [tab, setTab] = useState<'current'|'history'|'bench'>('current');
  const [data] = useState<Allocation[]>(MOCK_ALLOCATIONS);
  const [editingRow, setEditingRow] = useState<Allocation | null>(null);

  const filtered = tab === 'bench'
    ? data.filter(a => a.status === 'upcoming')
    : tab === 'current'
    ? data.filter(a => a.status === 'active')
    : data;

  const columns = [
    { key: 'employeeName', header: 'Employee',   sortable: true },
    { key: 'projectName',  header: 'Project',    sortable: true },
    { key: 'account',      header: 'Account',    sortable: true },
    { key: 'allocationPercentage', header: '% Alloc', sortable: true,
      render: (val: unknown) => `${val}%`
    },
    { key: 'startDate',  header: 'Start', sortable: true,
      render: (val: unknown) => new Date(String(val)).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })
    },
    { key: 'endDate', header: 'End', sortable: true,
      render: (val: unknown) => val ? new Date(String(val)).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }) : '—'
    },
    { key: 'status', header: 'Status', sortable: true,
      render: (val: unknown) => <Badge variant={val as Allocation['status']} dot>{String(val)}</Badge>
    },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>Allocations</h2>
          <p className={styles.pageSubtitle}>{data.filter(a=>a.status==='active').length} active · {data.filter(a=>a.status==='upcoming').length} upcoming</p>
        </div>
      </div>

      <div className={styles.tabGroup}>
        {(['current','history','bench'] as const).map((t) => (
          <button key={t} className={`${styles.tab} ${tab===t?styles.tabActive:''}`} onClick={()=>setTab(t)}>
            {t.charAt(0).toUpperCase()+t.slice(1)}
          </button>
        ))}
      </div>

      <DataTable columns={columns as Parameters<typeof DataTable>[0]['columns']} data={filtered} keyField="id" searchPlaceholder="Search allocations…"
        actions={(row) => (
          <div className={styles.rowActions}>
            <Button variant="icon" size="sm" title="Edit" onClick={() => setEditingRow(row as Allocation)}><Edit size={14}/></Button>
          </div>
        )}
      />

      <Modal open={!!editingRow} onClose={() => setEditingRow(null)} title="Edit Allocation" subtitle={`Update allocation for ${editingRow?.employeeName}`} size="md">
        <div className={styles.formGrid}>
          <div className={styles.field}><label className={styles.fieldLabel}>Project</label><input className={styles.fieldInput} defaultValue={editingRow?.projectName} /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Account</label><input className={styles.fieldInput} defaultValue={editingRow?.account} /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Allocation %</label><input className={styles.fieldInput} type="number" defaultValue={editingRow?.allocationPercentage} /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Status</label>
            <select className={styles.fieldInput} defaultValue={editingRow?.status}>
              <option value="active">Active</option>
              <option value="upcoming">Upcoming</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div className={styles.field}><label className={styles.fieldLabel}>Start Date</label><input className={styles.fieldInput} type="date" defaultValue={editingRow?.startDate} /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>End Date</label><input className={styles.fieldInput} type="date" defaultValue={editingRow?.endDate || ''} /></div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 24, justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => setEditingRow(null)}>Cancel</Button>
          <Button variant="pill" size="sm" onClick={() => setEditingRow(null)}>Save Changes</Button>
        </div>
      </Modal>
    </div>
  );
}
