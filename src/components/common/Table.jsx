"use client";

import { tableFeatures, useTable } from "@tanstack/react-table";

// Core table only (no sorting or paging in the browser: those come from the API).
// Module scope keeps it stable between renders, as TanStack Table v9 requires.
const FEATURES = tableFeatures({});

/**
 * Shared data table on TanStack Table v9. `columns` are TanStack column definitions
 * (keep them at module scope); a column's `meta.className` styles its header and
 * cells (alignment, colour), and `meta.wrap` lets its heading and cells wrap on phones.
 */
export default function Table({ columns, data, getRowId, className = "" }) {
  const table = useTable({ features: FEATURES, columns, data, getRowId });

  return (
    <div className={`no-scrollbar overflow-x-auto ${className}`}>
      <table className="w-full border-collapse text-left">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className="border-b border-divider/45">
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  scope="col"
                  className={`px-1 py-2.5 font-medium sm:px-2 ${
                    header.column.columnDef.meta?.wrap ? "whitespace-normal sm:whitespace-nowrap" : "whitespace-nowrap"
                  } ${header.column.columnDef.meta?.className ?? ""}`}
                >
                  {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="border-b border-divider/30 last:border-b-0">
              {row.getAllCells().map((cell) => (
                <td
                  key={cell.id}
                  className={`px-1 py-2 sm:px-2 ${
                    cell.column.columnDef.meta?.wrap ? "whitespace-normal sm:whitespace-nowrap" : "whitespace-nowrap"
                  } ${cell.column.columnDef.meta?.className ?? ""}`}
                >
                  <table.FlexRender cell={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
