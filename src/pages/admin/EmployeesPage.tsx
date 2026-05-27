import React, { useState } from 'react';
import { Plus, Upload, Edit, Trash2, UserX, Eye } from 'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { MOCK_EMPLOYEES } from '../../data/mockData';
import type { Employee } from '../../types';
import styles from '../PageStyles.module.css';

export function EmployeesPage() {
  const [data, setData] = useState<Employee[]>(MOCK_EMPLOYEES);
  const [selected, setSelected] = useState<Employee[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [editingRow, setEditingRow] = useState<Employee | null>(null);
  const [viewingRow, setViewingRow] = useState<Employee | null>(null);
  const [exitingRow, setExitingRow] = useState<Employee | null>(null);

  const columns = [
    { key: 'portalId', header: 'Portal ID', sortable: true, width: '100px' },
    { key: 'name',     header: 'Name',      sortable: true,
      render: (_: unknown, row: Employee) => (
        <div className={styles.nameCell}>
          <div className={styles.nameAvatar}>{row.name.charAt(0)}</div>
          <div>
            <div className={styles.namePrimary}>{row.name}</div>
            <div className={styles.nameSecondary}>{row.email}</div>
          </div>
        </div>
      )
    },
    { key: 'designation', header: 'Designation', sortable: true },
    { key: 'department',  header: 'Department',  sortable: true },
    { key: 'skills', header: 'Skills',
      render: (_: unknown, row: Employee) => (
        <div className={styles.pillGroup}>
          {row.skills.slice(0, 2).map((s) => (
            <span key={s} className={styles.skillPill}>{s}</span>
          ))}
          {row.skills.length > 2 && <span className={styles.skillPill}>+{row.skills.length - 2}</span>}
        </div>
      )
    },
    { key: 'status', header: 'Status', sortable: true,
      render: (val: unknown) => <Badge variant={val as 'active' | 'bench' | 'exited'} dot>{String(val)}</Badge>
    },
    { key: 'joiningDate', header: 'Joined', sortable: true,
      render: (val: unknown) => new Date(String(val)).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>Employees</h2>
          <p className={styles.pageSubtitle}>{data.length} total · {data.filter(e => e.status === 'bench').length} on bench</p>
        </div>
        <div className={styles.headerActions}>
          {selected.length > 0 && (
            <>
              <Button variant="ghost" size="sm" icon={<Edit size={14}/>}>Bulk Edit ({selected.length})</Button>
              <Button variant="danger" size="sm" icon={<Trash2 size={14}/>}>Delete Selected</Button>
            </>
          )}
          <Button variant="ghost" size="sm" icon={<Upload size={14}/>}>Bulk Upload</Button>
          <Button variant="pill"  size="sm" icon={<Plus size={14}/>} onClick={() => setShowAdd(true)}>Add Employee</Button>
        </div>
      </div>

      <DataTable
        columns={columns as Parameters<typeof DataTable>[0]['columns']}
        data={data}
        keyField="id"
        searchPlaceholder="Search employees…"
        selectable
        onSelectionChange={setSelected}
        actions={(row) => (
          <div className={styles.rowActions}>
            <Button variant="icon" size="sm" title="View" onClick={() => setViewingRow(row as Employee)}><Eye size={14}/></Button>
            <Button variant="icon" size="sm" title="Edit" onClick={() => setEditingRow(row as Employee)}><Edit size={14}/></Button>
            <Button variant="icon" size="sm" title="Exit employee" onClick={() => setExitingRow(row as Employee)}><UserX size={14}/></Button>
            <Button variant="icon" size="sm" title="Delete" onClick={() => setData((d) => d.filter((e) => e.id !== row.id))}>
              <Trash2 size={14}/>
            </Button>
          </div>
        )}
      />

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Employee" subtitle="Create a new profile and assign a role" size="md">
        <div className={styles.formGrid}>
          <div className={styles.field}><label className={styles.fieldLabel}>Full Name</label><input className={styles.fieldInput} placeholder="e.g. John Doe" /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Email Address</label><input className={styles.fieldInput} placeholder="john.doe@nttdata.com" type="email" /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Portal ID</label><input className={styles.fieldInput} placeholder="6-digit ID" maxLength={6} /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Department</label><input className={styles.fieldInput} placeholder="e.g. Engineering" /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Designation</label><input className={styles.fieldInput} placeholder="e.g. Senior Developer" /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Joining Date</label><input className={styles.fieldInput} type="date" /></div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 24, justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => setShowAdd(false)}>Cancel</Button>
          <Button variant="pill" size="sm" onClick={() => setShowAdd(false)}>Add Employee</Button>
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal open={!!editingRow} onClose={() => setEditingRow(null)} title="Edit Employee" subtitle={`Update details for ${editingRow?.name}`} size="md">
        <div className={styles.formGrid}>
          <div className={styles.field}><label className={styles.fieldLabel}>Full Name</label><input className={styles.fieldInput} defaultValue={editingRow?.name} /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Email Address</label><input className={styles.fieldInput} defaultValue={editingRow?.email} type="email" /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Portal ID</label><input className={styles.fieldInput} defaultValue={editingRow?.portalId} maxLength={6} /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Department</label><input className={styles.fieldInput} defaultValue={editingRow?.department} /></div>
          <div className={styles.field}><label className={styles.fieldLabel}>Designation</label><input className={styles.fieldInput} defaultValue={editingRow?.designation} /></div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 24, justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => setEditingRow(null)}>Cancel</Button>
          <Button variant="pill" size="sm" onClick={() => setEditingRow(null)}>Save Changes</Button>
        </div>
      </Modal>

      {/* View Modal */}
      <Modal open={!!viewingRow} onClose={() => setViewingRow(null)} title="Employee Profile" size="sm">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div className={styles.profileAvatarLg} style={{ width: 64, height: 64, fontSize: 24 }}>{viewingRow?.name.charAt(0)}</div>
            <div>
              <h3 style={{ color: 'var(--text-heading)', fontSize: 18 }}>{viewingRow?.name}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>{viewingRow?.email}</p>
            </div>
          </div>
          <div className={styles.detailGrid} style={{ gridTemplateColumns: '1fr 1fr' }}>
            <div className={styles.detailItem}><span className={styles.detailLabel}>Portal ID</span><span className={styles.detailValue}>{viewingRow?.portalId}</span></div>
            <div className={styles.detailItem}><span className={styles.detailLabel}>Status</span><Badge variant={viewingRow?.status as any}>{viewingRow?.status}</Badge></div>
            <div className={styles.detailItem}><span className={styles.detailLabel}>Department</span><span className={styles.detailValue}>{viewingRow?.department}</span></div>
            <div className={styles.detailItem}><span className={styles.detailLabel}>Designation</span><span className={styles.detailValue}>{viewingRow?.designation}</span></div>
          </div>
        </div>
        <div style={{ display: 'flex', marginTop: 24, justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => setViewingRow(null)}>Close</Button>
        </div>
      </Modal>

      {/* Exit Modal */}
      <Modal open={!!exitingRow} onClose={() => setExitingRow(null)} title="Initiate Exit" subtitle={`Process exit for ${exitingRow?.name}`} size="sm">
        <div className={styles.field} style={{ marginBottom: 16 }}>
          <label className={styles.fieldLabel}>Last Working Day</label>
          <input className={styles.fieldInput} type="date" />
        </div>
        <div className={styles.field}>
          <label className={styles.fieldLabel}>Reason for Exit</label>
          <select className={styles.fieldInput}>
            <option>Voluntary Resignation</option>
            <option>Termination</option>
            <option>End of Contract</option>
          </select>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 24, justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={() => setExitingRow(null)}>Cancel</Button>
          <Button variant="danger" size="sm" onClick={() => setExitingRow(null)}>Confirm Exit</Button>
        </div>
      </Modal>
    </div>
  );
}
