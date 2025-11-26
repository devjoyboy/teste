
import React from 'react';

interface Column<T> {
  header: string;
  accessor: keyof T;
  cell?: (item: T) => React.ReactNode;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
}

const statusColors: { [key: string]: string } = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-slate-100 text-slate-800',
    paid: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    overdue: 'bg-red-100 text-red-800',
};

function Table<T extends { id: string }>({ columns, data }: TableProps<T>) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            {columns.map((col) => (
              <th
                key={String(col.accessor)}
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-200">
          {data.map((item) => (
            <tr key={item.id} className="hover:bg-slate-50">
              {columns.map((col) => {
                 return (
                    <td key={String(col.accessor)} className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                        {col.cell ? col.cell(item) : (() => {
                            const value = item[col.accessor] as string;
                            const isStatus = col.accessor === 'status';
                            const statusClass = isStatus ? statusColors[value] || '' : '';

                            if (isStatus) {
                                return (
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusClass}`}>
                                        {value}
                                    </span>
                                );
                            }
                            return String(value);
                        })()}
                    </td>
                 );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;