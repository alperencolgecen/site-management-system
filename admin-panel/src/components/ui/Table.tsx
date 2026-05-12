import React from 'react';
import { clsx } from 'clsx';

interface Column<T> {
  key: string;
  title: string;
  render?: (row: T) => React.ReactNode;
  width?: string;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  emptyText?: string;
  accentColor?: string;
  onRowClick?: (row: T) => void;
}

export function Table<T extends Record<string, unknown>>({
  columns,
  data,
  loading = false,
  emptyText = 'Kayıt bulunamadı',
  accentColor = '#6366F1',
  onRowClick,
}: TableProps<T>) {
  if (loading) {
    return (
      <div className="w-full space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-14 bg-white/5 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-500">
        <p>{emptyText}</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto" style={{ '--accent': accentColor } as React.CSSProperties}>
      <table className="w-full border-collapse">
        <thead className="bg-white/[0.02]">
          <tr className="border-b border-white/10">
            {columns.map((col) => (
              <th
                key={col.key}
                className="text-left py-3.5 px-5 text-[11px] font-semibold text-gray-400 uppercase tracking-wider"
                style={{ width: col.width }}
              >
                {col.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {data.map((row, idx) => (
            <tr
              key={idx}
              className={clsx(
                'transition-colors duration-150',
                idx % 2 === 1 && 'bg-white/[0.01]',
                onRowClick &&
                  'cursor-pointer hover:bg-white/[0.04] hover:shadow-[inset_3px_0_0_var(--accent)] focus-visible:outline-none focus-visible:shadow-[inset_3px_0_0_var(--accent)]'
              )}
              onClick={() => onRowClick?.(row)}
              tabIndex={onRowClick ? 0 : undefined}
            >
              {columns.map((col) => (
                <td key={col.key} className="py-4 px-5 text-sm text-gray-300 whitespace-nowrap">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
