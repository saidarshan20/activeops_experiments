import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, ChevronsUpDown, Search } from 'lucide-react';
import type { TableColumn } from '../../types';
import styles from './DataTable.module.css';

interface DataTableProps<T extends object> {
  columns: TableColumn<T>[];
  data: T[];
  keyField: keyof T;
  pageSize?: number;
  searchable?: boolean;
  searchPlaceholder?: string;
  selectable?: boolean;
  onSelectionChange?: (selected: T[]) => void;
  loading?: boolean;
  emptyMessage?: string;
  actions?: (row: T) => React.ReactNode;
  toolbar?: React.ReactNode;
}

type SortDir = 'asc' | 'desc' | null;

export function DataTable<T extends object>({
  columns,
  data,
  keyField,
  pageSize = 20,
  searchable = true,
  searchPlaceholder = 'Search…',
  selectable = false,
  onSelectionChange,
  loading = false,
  emptyMessage = 'No records found.',
  actions,
  toolbar,
}: DataTableProps<T>) {
  const [page, setPage]           = useState(1);
  const [sortKey, setSortKey]     = useState<string | null>(null);
  const [sortDir, setSortDir]     = useState<SortDir>(null);
  const [search, setSearch]       = useState('');
  const [selected, setSelected]   = useState<Set<unknown>>(new Set());

  // Filter
  const filtered = useMemo(() => {
    if (!search.trim()) return data;
    const q = search.toLowerCase();
    return data.filter((row) =>
      columns.some((col) => {
        const val = (row as Record<string, unknown>)[col.key as string];
        return String(val ?? '').toLowerCase().includes(q);
      })
    );
  }, [data, search, columns]);

  // Sort
  const sorted = useMemo(() => {
    if (!sortKey || !sortDir) return filtered;
    return [...filtered].sort((a, b) => {
      const av = (a as Record<string, unknown>)[sortKey] ?? '';
      const bv = (b as Record<string, unknown>)[sortKey] ?? '';
      const cmp = String(av).localeCompare(String(bv), undefined, { numeric: true });
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [filtered, sortKey, sortDir]);

  // Paginate
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const paginated  = sorted.slice((page - 1) * pageSize, page * pageSize);

  function handleSort(key: string) {
    if (sortKey !== key) { setSortKey(key); setSortDir('asc'); }
    else if (sortDir === 'asc') setSortDir('desc');
    else { setSortKey(null); setSortDir(null); }
    setPage(1);
  }

  function handleSearch(val: string) {
    setSearch(val);
    setPage(1);
  }

  function toggleRow(key: unknown) {
    const next = new Set(selected);
    next.has(key) ? next.delete(key) : next.add(key);
    setSelected(next);
    onSelectionChange?.(data.filter((r) => next.has((r as Record<string, unknown>)[keyField as string])));
  }

  function toggleAll() {
    if (selected.size === paginated.length) {
      setSelected(new Set());
      onSelectionChange?.([]);
    } else {
      const keys = paginated.map((r) => (r as Record<string, unknown>)[keyField as string]);
      setSelected(new Set(keys));
      onSelectionChange?.(paginated);
    }
  }

  function SortIcon({ col }: { col: TableColumn<T> }) {
    if (!col.sortable) return null;
    if (sortKey === col.key) {
      return sortDir === 'asc'
        ? <ChevronUp size={13} className={styles.sortActive} />
        : <ChevronDown size={13} className={styles.sortActive} />;
    }
    return <ChevronsUpDown size={13} className={styles.sortInactive} />;
  }

  const allSelected = paginated.length > 0 && paginated.every((r) => selected.has((r as Record<string, unknown>)[keyField as string]));

  return (
    <div className={styles.wrapper}>
      {/* Table toolbar */}
      {(searchable || toolbar) && (
        <div className={styles.tableToolbar}>
          {searchable && (
            <div className={styles.searchWrap}>
              <Search size={14} className={styles.searchIcon} />
              <input
                type="text"
                placeholder={searchPlaceholder}
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                className={styles.searchInput}
                aria-label="Table search"
              />
              {search && (
                <button className={styles.clearBtn} onClick={() => handleSearch('')} aria-label="Clear search">×</button>
              )}
            </div>
          )}
          {toolbar && <div className={styles.toolbarRight}>{toolbar}</div>}
        </div>
      )}

      {/* Bulk selection bar */}
      {selectable && selected.size > 0 && (
        <div className={`${styles.selectionBar} animate-slide-down`}>
          <span>{selected.size} row{selected.size !== 1 ? 's' : ''} selected</span>
          <button className={styles.clearSelBtn} onClick={() => { setSelected(new Set()); onSelectionChange?.([]); }}>Clear</button>
        </div>
      )}

      {/* Table */}
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {selectable && (
                <th className={`${styles.th} ${styles.checkTh}`}>
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    className={styles.checkbox}
                    aria-label="Select all"
                  />
                </th>
              )}
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  className={`${styles.th} ${col.sortable ? styles.thSortable : ''}`}
                  style={{ width: col.width }}
                  onClick={col.sortable ? () => handleSort(col.key as string) : undefined}
                >
                  <span className={styles.thContent}>
                    {col.header}
                    <SortIcon col={col} />
                  </span>
                </th>
              ))}
              {actions && <th className={`${styles.th} ${styles.actionsTh}`}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className={styles.tr}>
                  {selectable && <td className={styles.td}><div className="skeleton" style={{ height: 16, width: 16 }} /></td>}
                  {columns.map((col) => (
                    <td key={String(col.key)} className={styles.td}>
                      <div className={`skeleton ${styles.skeletonCell}`} />
                    </td>
                  ))}
                  {actions && <td className={styles.td}><div className="skeleton" style={{ height: 28, width: 80, borderRadius: 8 }} /></td>}
                </tr>
              ))
            ) : paginated.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0) + (actions ? 1 : 0)} className={styles.emptyCell}>
                  <div className={styles.empty}>
                    <span className={styles.emptyIcon}>⊘</span>
                    <span>{emptyMessage}</span>
                  </div>
                </td>
              </tr>
            ) : (
              paginated.map((row) => {
                const rowKey = (row as Record<string, unknown>)[keyField as string];
                const isSelected = selected.has(rowKey);
                return (
                  <tr
                    key={String(rowKey)}
                    className={`${styles.tr} ${isSelected ? styles.trSelected : ''}`}
                    onClick={selectable ? () => toggleRow(rowKey) : undefined}
                  >
                    {selectable && (
                      <td className={styles.td} onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleRow(rowKey)}
                          className={styles.checkbox}
                          aria-label={`Select row ${String(rowKey)}`}
                        />
                      </td>
                    )}
                    {columns.map((col) => (
                      <td key={String(col.key)} className={styles.td}>
                        {col.render
                          ? col.render((row as Record<string, unknown>)[col.key as string], row)
                          : <span className="truncate">{String((row as Record<string, unknown>)[col.key as string] ?? '—')}</span>
                        }
                      </td>
                    ))}
                    {actions && (
                      <td className={`${styles.td} ${styles.actionsTd}`} onClick={(e) => e.stopPropagation()}>
                        {actions(row)}
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {!loading && sorted.length > pageSize && (
        <div className={styles.pagination}>
          <span className={styles.paginationInfo}>
            {Math.min((page - 1) * pageSize + 1, sorted.length)}–{Math.min(page * pageSize, sorted.length)} of {sorted.length}
          </span>
          <div className={styles.paginationControls}>
            <button className={styles.pageBtn} onClick={() => setPage(1)}          disabled={page === 1}>«</button>
            <button className={styles.pageBtn} onClick={() => setPage((p) => p - 1)} disabled={page === 1}>‹</button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const start = Math.max(1, Math.min(page - 2, totalPages - 4));
              const pg = start + i;
              return (
                <button key={pg} className={`${styles.pageBtn} ${pg === page ? styles.pageBtnActive : ''}`} onClick={() => setPage(pg)}>
                  {pg}
                </button>
              );
            })}
            <button className={styles.pageBtn} onClick={() => setPage((p) => p + 1)} disabled={page === totalPages}>›</button>
            <button className={styles.pageBtn} onClick={() => setPage(totalPages)}  disabled={page === totalPages}>»</button>
          </div>
        </div>
      )}
    </div>
  );
}
