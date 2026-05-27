import React, { useState } from 'react';
import { Eye, Edit } from 'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { MOCK_PROPOSALS } from '../../data/mockData';
import type { Proposal } from '../../types';
import styles from '../PageStyles.module.css';

export function ProposalsPage() {
  const [data] = useState<Proposal[]>(MOCK_PROPOSALS);
  const [viewingRow, setViewingRow] = useState<Proposal | null>(null);
  const [editingRow, setEditingRow] = useState<Proposal | null>(null);
  const columns = [
    { key: 'employeeName', header: 'Employee',  sortable: true },
    { key: 'position',     header: 'Position',  sortable: true },
    { key: 'account',      header: 'Account',   sortable: true },
    { key: 'submittedDate',header: 'Submitted', sortable: true,
      render: (val: unknown) => new Date(String(val)).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric'})
    },
    { key: 'status', header: 'Status', sortable: true,
      render: (val: unknown) => <Badge variant={val as Proposal['status']} dot>{String(val).charAt(0).toUpperCase()+String(val).slice(1)}</Badge>
    },
  ];
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>Proposals</h2>
          <p className={styles.pageSubtitle}>{data.filter(p=>['submitted','screening','interview','offered'].includes(p.status)).length} active</p>
        </div>
      </div>
      <DataTable columns={columns as Parameters<typeof DataTable>[0]['columns']} data={data} keyField="id" searchPlaceholder="Search proposals…"
        actions={(row) => (
          <div className={styles.rowActions}>
            <Button variant="icon" size="sm" title="View" onClick={() => setViewingRow(row as Proposal)}><Eye size={14}/></Button>
            <Button variant="icon" size="sm" title="Edit" onClick={() => setEditingRow(row as Proposal)}><Edit size={14}/></Button>
          </div>
        )}
      />

      {/* Edit Modal */}
      <Modal open={!!editingRow} onClose={() => setEditingRow(null)} title="Edit Proposal" subtitle={`Update proposal for ${editingRow?.employeeName}`} size="md">
        <div className={styles.formGrid}>
          <div className={styles.field}><label className={styles.fieldLabel}>Position</label><input className={styles.fieldInput} defaultValue={editingRow?.position} /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Account</label><input className={styles.fieldInput} defaultValue={editingRow?.account} /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Status</label>
            <select className={styles.fieldInput} defaultValue={editingRow?.status}>
              <option value="submitted">Submitted</option>
              <option value="screening">Screening</option>
              <option value="interview">Interview</option>
              <option value="offered">Offered</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <div className={styles.field}><label className={styles.fieldLabel}>Feedback</label><input className={styles.fieldInput} defaultValue={editingRow?.feedback} /></div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 24, justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => setEditingRow(null)}>Cancel</Button>
          <Button variant="pill" size="sm" onClick={() => setEditingRow(null)}>Save Changes</Button>
        </div>
      </Modal>

      {/* View Modal */}
      <Modal open={!!viewingRow} onClose={() => setViewingRow(null)} title="Proposal Details" subtitle={viewingRow?.employeeName} size="sm">
        <div className={styles.detailGrid} style={{ gridTemplateColumns: '1fr 1fr' }}>
          <div className={styles.detailItem}><span className={styles.detailLabel}>Account</span><span className={styles.detailValue}>{viewingRow?.account}</span></div>
          <div className={styles.detailItem}><span className={styles.detailLabel}>Position</span><span className={styles.detailValue}>{viewingRow?.position}</span></div>
          <div className={styles.detailItem}><span className={styles.detailLabel}>Status</span><Badge variant={viewingRow?.status as any}>{viewingRow?.status}</Badge></div>
          <div className={styles.detailItem}><span className={styles.detailLabel}>Submitted</span><span className={styles.detailValue}>{viewingRow?.submittedDate && new Date(viewingRow.submittedDate).toLocaleDateString()}</span></div>
        </div>
        <div style={{ marginTop: 16 }}>
          <span className={styles.detailLabel}>Feedback</span>
          <p style={{ marginTop: 4, color: 'var(--text-primary)', fontSize: 'var(--text-caption)' }}>{viewingRow?.feedback || 'No feedback yet.'}</p>
        </div>
        <div style={{ display: 'flex', marginTop: 24, justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => setViewingRow(null)}>Close</Button>
        </div>
      </Modal>
    </div>
  );
}
