import React, { useState } from 'react';
import { Plus, Upload, Eye, Edit, Trash2 } from 'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { MOCK_REQUIREMENTS } from '../../data/mockData';
import type { Requirement } from '../../types';
import styles from '../PageStyles.module.css';

export function RequirementsPage() {
  const [data, setData] = useState<Requirement[]>(MOCK_REQUIREMENTS);
  const [showAdd, setShowAdd] = useState(false);
  const [viewingRow, setViewingRow] = useState<Requirement | null>(null);
  const [editingRow, setEditingRow] = useState<Requirement | null>(null);

  const columns = [
    { key: 'rrId',       header: 'RR ID',       sortable: true, width: '120px' },
    { key: 'account',    header: 'Account',      sortable: true },
    { key: 'position',   header: 'Position',     sortable: true },
    { key: 'techStack',  header: 'Tech Stack',
      render: (_: unknown, row: Requirement) => (
        <div className={styles.pillGroup}>
          {row.techStack.map((t) => <span key={t} className={styles.skillPill}>{t}</span>)}
        </div>
      )
    },
    { key: 'priority', header: 'Priority', sortable: true,
      render: (val: unknown) => <Badge variant={val as 'high'|'medium'|'low'}>{String(val)}</Badge>
    },
    { key: 'status', header: 'Status', sortable: true,
      render: (val: unknown) => <Badge variant={val as Requirement['status']} dot>{String(val).replace('_',' ')}</Badge>
    },
    { key: 'openDate', header: 'Opened', sortable: true,
      render: (val: unknown) => new Date(String(val)).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    },
  ];
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>Requirements</h2>
          <p className={styles.pageSubtitle}>{data.filter(r=>r.status==='open').length} open · {data.filter(r=>r.status==='in_progress').length} in progress</p>
        </div>
        <div className={styles.headerActions}>
          <Button variant="ghost" size="sm" icon={<Upload size={14}/>}>Bulk Upload</Button>
          <Button variant="pill"  size="sm" icon={<Plus size={14}/>} onClick={() => setShowAdd(true)}>Add Requirement</Button>
        </div>
      </div>
      <DataTable columns={columns as Parameters<typeof DataTable>[0]['columns']} data={data} keyField="id" selectable searchPlaceholder="Search requirements…"
        actions={(row) => (
          <div className={styles.rowActions}>
            <Button variant="icon" size="sm" title="View" onClick={() => setViewingRow(row as Requirement)}><Eye size={14}/></Button>
            <Button variant="icon" size="sm" title="Edit" onClick={() => setEditingRow(row as Requirement)}><Edit size={14}/></Button>
            <Button variant="icon" size="sm" title="Delete" onClick={() => setData(d => d.filter(r => r.id !== row.id))}><Trash2 size={14}/></Button>
          </div>
        )}
      />

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Requirement" subtitle="Create a new resource request" size="md">
        <div className={styles.formGrid}>
          <div className={styles.field}><label className={styles.fieldLabel}>Account / Client</label><input className={styles.fieldInput} placeholder="e.g. JP Morgan" /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Position Title</label><input className={styles.fieldInput} placeholder="e.g. Senior React Developer" /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Tech Stack (comma separated)</label><input className={styles.fieldInput} placeholder="React, TypeScript, GraphQL" /></div>
          <div className={styles.field}>
            <label className={styles.fieldLabel}>Priority</label>
            <select className={styles.fieldInput}>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 24, justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => setShowAdd(false)}>Cancel</Button>
          <Button variant="pill" size="sm" onClick={() => setShowAdd(false)}>Create Requirement</Button>
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal open={!!editingRow} onClose={() => setEditingRow(null)} title="Edit Requirement" subtitle={`Update details for ${editingRow?.rrId}`} size="md">
        <div className={styles.formGrid}>
          <div className={styles.field}><label className={styles.fieldLabel}>Account / Client</label><input className={styles.fieldInput} defaultValue={editingRow?.account} /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Position Title</label><input className={styles.fieldInput} defaultValue={editingRow?.position} /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Tech Stack</label><input className={styles.fieldInput} defaultValue={editingRow?.techStack.join(', ')} /></div>
          <div className={styles.field}>
            <label className={styles.fieldLabel}>Status</label>
            <select className={styles.fieldInput} defaultValue={editingRow?.status}>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="fulfilled">Fulfilled</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 24, justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => setEditingRow(null)}>Cancel</Button>
          <Button variant="pill" size="sm" onClick={() => setEditingRow(null)}>Save Changes</Button>
        </div>
      </Modal>

      {/* View Modal */}
      <Modal open={!!viewingRow} onClose={() => setViewingRow(null)} title="Requirement Details" subtitle={viewingRow?.rrId} size="sm">
        <div className={styles.detailGrid} style={{ gridTemplateColumns: '1fr 1fr' }}>
          <div className={styles.detailItem}><span className={styles.detailLabel}>Account</span><span className={styles.detailValue}>{viewingRow?.account}</span></div>
          <div className={styles.detailItem}><span className={styles.detailLabel}>Position</span><span className={styles.detailValue}>{viewingRow?.position}</span></div>
          <div className={styles.detailItem}><span className={styles.detailLabel}>Status</span><Badge variant={viewingRow?.status as any}>{viewingRow?.status}</Badge></div>
          <div className={styles.detailItem}><span className={styles.detailLabel}>Priority</span><Badge variant={viewingRow?.priority as any}>{viewingRow?.priority}</Badge></div>
        </div>
        <div style={{ marginTop: 16 }}>
          <span className={styles.detailLabel}>Tech Stack</span>
          <div className={styles.pillGroup} style={{ marginTop: 8 }}>
            {viewingRow?.techStack.map(t => <span key={t} className={styles.skillPill}>{t}</span>)}
          </div>
        </div>
        <div style={{ display: 'flex', marginTop: 24, justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => setViewingRow(null)}>Close</Button>
        </div>
      </Modal>
    </div>
  );
}
