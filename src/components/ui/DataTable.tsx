import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Column<T> {
  header: string;
  accessorKey?: keyof T;
  cell?: (item: T) => React.ReactNode;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onRowClick?: (item: T) => void;
}

export function DataTable<T>({ data, columns, onRowClick }: DataTableProps<T>) {
  return (
    <div className="card overflow-hidden">

      {/* Desktop Table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200">
              {columns.map((col, idx) => (
                <th key={idx} className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((item, rowIdx) => (
              <tr
                key={rowIdx}
                className={`
                  transition-colors duration-150
                  ${onRowClick ? "cursor-pointer hover:bg-primary/[0.03]" : "hover:bg-slate-50"}
                `}
                onClick={() => onRowClick?.(item)}
              >
                {columns.map((col, colIdx) => (
                  <td key={colIdx} className="px-5 py-3.5 text-slate-700 whitespace-nowrap">
                    {col.cell ? col.cell(item) : col.accessorKey ? String(item[col.accessorKey]) : null}
                  </td>
                ))}
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-5 py-12 text-center text-slate-400">
                  <p className="text-sm">No records found.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="sm:hidden divide-y divide-slate-100">
        {data.length === 0 && (
          <div className="px-4 py-12 text-center text-slate-400 text-sm">No records found.</div>
        )}
        {data.map((item, rowIdx) => (
          <div
            key={rowIdx}
            className={`p-4 space-y-2 ${onRowClick ? "cursor-pointer active:bg-slate-50" : ""}`}
            onClick={() => onRowClick?.(item)}
          >
            {columns.map((col, colIdx) => (
              <div key={colIdx} className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wide flex-shrink-0">
                  {col.header}
                </span>
                <span className="text-sm text-slate-700 text-right truncate">
                  {col.cell ? col.cell(item) : col.accessorKey ? String(item[col.accessorKey]) : null}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Pagination Footer */}
      <div className="px-4 sm:px-5 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span>Showing {data.length} results</span>
        <div className="flex gap-1">
          <button className="p-1.5 rounded-md hover:bg-slate-100 disabled:opacity-40 transition-colors" disabled>
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="p-1.5 rounded-md hover:bg-slate-100 disabled:opacity-40 transition-colors" disabled>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
