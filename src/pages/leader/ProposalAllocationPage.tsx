import React, { useState } from 'react';
import { DataTable } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import { MOCK_PROPOSALS, MOCK_ALLOCATIONS } from '../../data/mockData';
import type { Proposal } from '../../types';
import styles from '../PageStyles.module.css';

export function ProposalAllocationPage() {
  const [tab, setTab] = useState<'proposals'|'allocations'>('proposals');
  const proposals  = MOCK_PROPOSALS;
  const allocations = MOCK_ALLOCATIONS;

  const proposalCols = [
    { key: 'employeeName', header: 'Employee',  sortable: true },
    { key: 'position',     header: 'Position',  sortable: true },
    { key: 'account',      header: 'Account',   sortable: true },
    { key: 'submittedDate',header: 'Submitted', sortable: true,
      render: (val: unknown) => new Date(String(val)).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })
    },
    { key: 'status', header: 'Stage', sortable: true,
      render: (val: unknown) => <Badge variant={val as Proposal['status']} dot>{String(val).charAt(0).toUpperCase()+String(val).slice(1)}</Badge>
    },
  ];

  const allocCols = [
    { key: 'employeeName', header: 'Employee',    sortable: true },
    { key: 'projectName',  header: 'Project',     sortable: true },
    { key: 'account',      header: 'Account',     sortable: true },
    { key: 'allocationPercentage', header: '% Alloc', render: (v: unknown) => `${v}%` },
    { key: 'startDate', header: 'Start', render: (v: unknown) => new Date(String(v)).toLocaleDateString('en-IN', { month:'short', year:'numeric' }) },
    { key: 'status', header: 'Status', render: (v: unknown) => <Badge variant={v as 'active'|'completed'|'upcoming'} dot>{String(v)}</Badge> },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>Proposals & Allocations</h2>
        </div>
        <div className={styles.tabGroup}>
          <button className={`${styles.tab} ${tab==='proposals'?styles.tabActive:''}`} onClick={()=>setTab('proposals')}>Proposals</button>
          <button className={`${styles.tab} ${tab==='allocations'?styles.tabActive:''}`} onClick={()=>setTab('allocations')}>Allocations</button>
        </div>
      </div>
      {tab === 'proposals' ? (
        <DataTable columns={proposalCols as Parameters<typeof DataTable>[0]['columns']} data={proposals} keyField="id" searchPlaceholder="Search proposals…" />
      ) : (
        <DataTable columns={allocCols as Parameters<typeof DataTable>[0]['columns']} data={allocations} keyField="id" searchPlaceholder="Search allocations…" />
      )}
    </div>
  );
}
