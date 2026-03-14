import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ChevronsUpDown, Search, Download, Filter } from 'lucide-react';

interface Column {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  render?: (value: any, row: any) => React.ReactNode;
}

interface TableProps {
  columns: Column[];
  data: any[];
  striped?: boolean;
  hoverable?: boolean;
  bordered?: boolean;
  compact?: boolean;
  sortable?: boolean;
  searchable?: boolean;
  downloadable?: boolean;
  filterable?: boolean;
  pagination?: boolean;
  pageSize?: number;
  loading?: boolean;
  emptyMessage?: string;
  onRowClick?: (row: any) => void;
}

/**
 * Table - Data table with NovaNews branding
 */
export const Table = ({
  columns,
  data,
  striped = false,
  hoverable = true,
  bordered = true,
  compact = false,
  sortable = true,
  searchable = false,
  downloadable = false,
  filterable = false,
  pagination = false,
  pageSize = 10,
  loading = false,
  emptyMessage = 'No data available',
  onRowClick,
}: TableProps) => {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Sorting
  const handleSort = (key: string) => {
    if (!sortable) return;

    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  // Filtering
  const filteredData = searchable
    ? data.filter((row) =>
        Object.values(row).some((value) =>
          String(value).toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : data;

  // Sorting
  const sortedData = sortKey
    ? [...filteredData].sort((a, b) => {
        const aVal = a[sortKey];
        const bVal = b[sortKey];

        if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      })
    : filteredData;

  // Pagination
  const totalPages = Math.ceil(sortedData.length / pageSize);
  const paginatedData = pagination
    ? sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize)
    : sortedData;

  // Export to CSV
  const handleDownload = () => {
    const csv = [
      columns.map((col) => col.label).join(','),
      ...sortedData.map((row) =>
        columns.map((col) => JSON.stringify(row[col.key] || '')).join(',')
      ),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'table-data.csv';
    a.click();
  };

  return (
    <div className="space-y-4">
      {/* Table Actions */}
      {(searchable || downloadable || filterable) && (
        <div className="flex items-center gap-3">
          {searchable && (
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white dark:bg-card border border-gray-300 dark:border-border rounded-lg text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:border-[#D3000D] dark:focus:border-[#D70025] focus:ring-2 focus:ring-[#D3000D]/20"
              />
            </div>
          )}

          {filterable && (
            <button className="px-4 py-2 border border-gray-300 dark:border-border rounded-lg flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:border-[#D3000D] dark:hover:border-[#D70025] transition-colors">
              <Filter size={18} />
              Filter
            </button>
          )}

          {downloadable && (
            <button
              onClick={handleDownload}
              className="px-4 py-2 border border-gray-300 dark:border-border rounded-lg flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:border-[#D3000D] dark:hover:border-[#D70025] transition-colors"
            >
              <Download size={18} />
              Export
            </button>
          )}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table
          className={`w-full ${
            bordered ? 'border border-gray-200 dark:border-border' : ''
          } rounded-lg overflow-hidden`}
        >
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`${compact ? 'px-3 py-2' : 'px-6 py-4'} text-${
                    column.align || 'left'
                  } text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider ${
                    column.sortable !== false && sortable ? 'cursor-pointer select-none' : ''
                  }`}
                  style={{ width: column.width }}
                  onClick={() =>
                    column.sortable !== false && sortable && handleSort(column.key)
                  }
                >
                  <div className="flex items-center gap-2">
                    {column.label}
                    {column.sortable !== false && sortable && (
                      <span>
                        {sortKey === column.key ? (
                          sortDirection === 'asc' ? (
                            <ChevronUp size={14} />
                          ) : (
                            <ChevronDown size={14} />
                          )
                        ) : (
                          <ChevronsUpDown size={14} className="text-gray-400" />
                        )}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-card divide-y divide-gray-200 dark:divide-border">
            {loading ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-12 text-center text-gray-500 dark:text-gray-400"
                >
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-[#D3000D] border-t-transparent rounded-full animate-spin" />
                    Loading...
                  </div>
                </td>
              </tr>
            ) : paginatedData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-12 text-center text-gray-500 dark:text-gray-400"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginatedData.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className={`${
                    striped && rowIndex % 2 === 1 ? 'bg-gray-50 dark:bg-gray-800/50' : ''
                  } ${
                    hoverable
                      ? 'hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors'
                      : ''
                  } ${onRowClick ? 'cursor-pointer' : ''}`}
                  onClick={() => onRowClick?.(row)}
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={`${compact ? 'px-3 py-2' : 'px-6 py-4'} text-${
                        column.align || 'left'
                      } text-sm text-gray-900 dark:text-white`}
                    >
                      {column.render
                        ? column.render(row[column.key], row)
                        : row[column.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Showing {(currentPage - 1) * pageSize + 1} to{' '}
            {Math.min(currentPage * pageSize, sortedData.length)} of {sortedData.length}{' '}
            results
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-2 border border-gray-300 dark:border-border rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  page === currentPage
                    ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white'
                    : 'border border-gray-300 dark:border-border text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-2 border border-gray-300 dark:border-border rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * SimpleTable - Minimal table without features
 */
export const SimpleTable = ({
  columns,
  data,
  compact = false,
}: {
  columns: Column[];
  data: any[];
  compact?: boolean;
}) => {
  return (
    <Table
      columns={columns}
      data={data}
      compact={compact}
      sortable={false}
      searchable={false}
      pagination={false}
      striped={false}
      hoverable={false}
      bordered={false}
    />
  );
};

/**
 * DataGrid - Feature-rich data grid
 */
export const DataGrid = ({
  columns,
  data,
}: {
  columns: Column[];
  data: any[];
}) => {
  return (
    <Table
      columns={columns}
      data={data}
      striped
      hoverable
      bordered
      sortable
      searchable
      downloadable
      filterable
      pagination
      pageSize={10}
    />
  );
};
