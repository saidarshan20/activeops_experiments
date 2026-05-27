import React, { useState } from 'react';
import { DataTable } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import { MOCK_EMPLOYEES } from '../../data/mockData';
import type { Employee } from '../../types';
import styles from '../PageStyles.module.css';

export function ResourceListPage() {
  const [data] = useState<Employee[]>(MOCK_EMPLOYEES);
  const columns = [
    { key: 'name', header: 'Employee', sortable: true,
      render: (_: unknown, row: Employee) => (
        <div className={styles.nameCell}>
          <div className={styles.nameAvatar}>{row.name.charAt(0)}</div>
          <div><div className={styles.namePrimary}>{row.name}</div><div className={styles.nameSecondary}>{row.email}</div></div>
        </div>
      )
    },
    { key: 'designation',  header: 'Designation', sortable: true },
    { key: 'department',   header: 'Department',  sortable: true },
    { key: 'skills', header: 'Skills',
      render: (_: unknown, row: Employee) => (
        <div className={styles.pillGroup}>
          {row.skills.slice(0,2).map(s=><span key={s} className={styles.skillPill}>{s}</span>)}
          {row.skills.length>2 && <span className={styles.skillPill}>+{row.skills.length-2}</span>}
        </div>
      )
    },
    { key: 'status', header: 'Status', sortable: true,
      render: (val: unknown) => <Badge variant={val as Employee['status']} dot>{String(val)}</Badge>
    },
  ];
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>Resource List</h2>
          <p className={styles.pageSubtitle}>Read-only view of all talent</p>
        </div>
      </div>
      <DataTable columns={columns as Parameters<typeof DataTable>[0]['columns']} data={data} keyField="id" searchPlaceholder="Search resources…" />
    </div>
  );
}
