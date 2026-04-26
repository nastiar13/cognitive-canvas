import clsx from 'clsx';
import Spinner from './Spinner';

/**
 * Generic, accessible DataTable.
 * @param {{ columns: { key, label, render? }[], rows: object[], isLoading: boolean, emptyMessage: string }} props
 */
export default function DataTable({ columns, rows = [], isLoading, emptyMessage = 'No data found.', onRowClick }) {
  return (
    <div className="w-full overflow-hidden rounded-2xl bg-white shadow-[0_4px_24px_rgba(25,28,30,0.05)]">
      {isLoading ? (
        <div className="flex h-48 items-center justify-center">
          <Spinner size="lg" />
        </div>
      ) : rows.length === 0 ? (
        <div className="flex h-48 items-center justify-center text-sm text-[#9ea5b0]">
          {emptyMessage}
        </div>
      ) : (
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#f2f4f6]">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-[#9ea5b0]"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.id ?? i}
                onClick={() => onRowClick && onRowClick(row)}
                className={clsx(
                  'border-b border-[#f7f9fb] transition-colors duration-150',
                  onRowClick ? 'hover:bg-[#f7f9fb] cursor-pointer' : ''
                )}
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-5 py-3.5 text-[#191c1e]">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
