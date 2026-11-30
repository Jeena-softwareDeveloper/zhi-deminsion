'use client';

import React, { useState, useMemo } from 'react';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Inbox,
  Loader2,
  LayoutGrid,
  Table as TableIcon,
} from 'lucide-react';

export interface Column<T> {
  key: string;
  header: React.ReactNode;
  accessor?: (row: T) => any;
  render?: (row: T, index: number) => React.ReactNode;
  className?: string;
  headerClassName?: string;
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
}

export type DataTableViewMode = 'cards' | 'table';

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor?: (item: T, index: number) => string;
  loading?: boolean;
  searchPlaceholder?: string;
  searchable?: boolean;
  searchFilter?: (item: T, query: string) => boolean;
  filterSlot?: React.ReactNode;
  actionsSlot?: React.ReactNode;
  pageSize?: number;
  emptyTitle?: string;
  emptySubtitle?: string;
  emptyIcon?: React.ReactNode;
  className?: string;
  hideToolbar?: boolean;
  /** Optional custom card renderer for Card Layout view */
  renderCard?: (row: T, index: number) => React.ReactNode;
  /** Initial view mode; defaults to 'cards' */
  defaultViewMode?: DataTableViewMode;
  /** Optional controlled view mode */
  viewMode?: DataTableViewMode;
  onViewModeChange?: (mode: DataTableViewMode) => void;
  /** Whether to show the Cards | Table switcher */
  showViewToggle?: boolean;
  /** Custom grid classes for card layout */
  cardsGridClassName?: string;
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor = (item: any, i) => item._id || item.id || item.slug || String(i),
  loading = false,
  searchPlaceholder = 'Search records...',
  searchable = true,
  searchFilter,
  filterSlot,
  actionsSlot,
  pageSize = 10,
  emptyTitle = 'No records found',
  emptySubtitle = 'Try adjusting your search or filters to find what you are looking for.',
  emptyIcon,
  className = '',
  hideToolbar = false,
  renderCard,
  defaultViewMode = 'cards',
  viewMode: controlledViewMode,
  onViewModeChange,
  showViewToggle = true,
  cardsGridClassName = 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4',
}: DataTableProps<T>) {
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [internalViewMode, setInternalViewMode] = useState<DataTableViewMode>(defaultViewMode);

  const effectiveViewMode = controlledViewMode ?? internalViewMode;
  const setViewMode = (mode: DataTableViewMode) => {
    if (onViewModeChange) {
      onViewModeChange(mode);
    } else {
      setInternalViewMode(mode);
    }
  };

  const hasSearchOrSlots = !hideToolbar && (searchable || Boolean(filterSlot) || Boolean(actionsSlot));
  const sortableColumns = useMemo(() => columns.filter((c) => c.sortable), [columns]);
  const showBar = hasSearchOrSlots || showViewToggle;

  // Handle Search Filtering
  const filteredData = useMemo(() => {
    if (!search.trim()) return data;

    if (searchFilter) {
      return data.filter((item) => searchFilter(item, search.trim()));
    }

    const query = search.toLowerCase().trim();
    return data.filter((item: any) => {
      return Object.values(item).some((val) => {
        if (typeof val === 'string' || typeof val === 'number') {
          return String(val).toLowerCase().includes(query);
        }
        return false;
      });
    });
  }, [data, search, searchFilter]);

  // Handle Sorting
  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;

    const col = columns.find((c) => c.key === sortKey);
    return [...filteredData].sort((a, b) => {
      let aVal = col?.accessor ? col.accessor(a) : (a as any)[sortKey];
      let bVal = col?.accessor ? col.accessor(b) : (b as any)[sortKey];

      if (aVal === undefined || aVal === null) aVal = '';
      if (bVal === undefined || bVal === null) bVal = '';

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
      }

      const strA = String(aVal).toLowerCase();
      const strB = String(bVal).toLowerCase();

      if (strA < strB) return sortOrder === 'asc' ? -1 : 1;
      if (strA > strB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortKey, sortOrder, columns]);

  // Handle Pagination
  const totalItems = sortedData.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedData = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, safePage, pageSize]);

  const handleSort = (colKey: string, sortable?: boolean) => {
    if (!sortable) return;
    if (sortKey === colKey) {
      if (sortOrder === 'asc') {
        setSortOrder('desc');
      } else {
        setSortKey(null);
        setSortOrder('asc');
      }
    } else {
      setSortKey(colKey);
      setSortOrder('asc');
    }
  };

  const getAlignmentClass = (align?: 'left' | 'center' | 'right') => {
    if (align === 'center') return 'text-center';
    if (align === 'right') return 'text-right';
    return 'text-left';
  };

  const renderCellValue = (col: Column<T>, row: T, globalIndex: number) =>
    col.render
      ? col.render(row, globalIndex)
      : col.accessor
      ? col.accessor(row)
      : (row as any)[col.key];

  // Fallback card layout derived automatically from columns when no custom renderCard is supplied
  const renderGenericCard = (row: T, index: number) => {
    const globalIndex = (safePage - 1) * pageSize + index;
    const primaryCol = columns[0];
    const actionsCol = columns.find((c) => c.key === 'actions');
    const detailCols = columns.filter((c, i) => i > 0 && c.key !== 'actions');

    return (
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs hover:shadow-md hover:border-blue-200 transition-all flex flex-col justify-between space-y-3">
        {primaryCol && (
          <div className="pb-3 border-b border-slate-100">
            {renderCellValue(primaryCol, row, globalIndex)}
          </div>
        )}

        {detailCols.length > 0 && (
          <div className="space-y-2 text-xs">
            {detailCols.map((col) => (
              <div key={col.key} className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0">
                  {col.header}
                </span>
                <div className="text-right min-w-0">{renderCellValue(col, row, globalIndex)}</div>
              </div>
            ))}
          </div>
        )}

        {actionsCol && (
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end">
            {renderCellValue(actionsCol, row, globalIndex)}
          </div>
        )}
      </div>
    );
  };

  const renderCardsSection = () => (
    <div className="flex-1 min-h-0 overflow-y-auto p-3.5 sm:p-4 bg-[#F8FAFC]/60">
      <div className={cardsGridClassName}>
        {paginatedData.map((row, index) => {
          const key = keyExtractor(row, index);
          const globalIndex = (safePage - 1) * pageSize + index;
          return (
            <React.Fragment key={key}>
              {renderCard ? renderCard(row, globalIndex) : renderGenericCard(row, index)}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );

  const renderEmptyOrLoading = () => (
    <div className="flex-1 min-h-[260px] flex items-center justify-center p-6">
      {loading ? (
        <div className="inline-flex flex-col items-center justify-center space-y-2 text-slate-400">
          <Loader2 className="w-7 h-7 animate-spin text-[#0066FF]" />
          <span className="text-xs font-semibold">Loading data...</span>
        </div>
      ) : (
        <div className="max-w-sm mx-auto flex flex-col items-center justify-center text-center p-4">
          <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
            {emptyIcon || <Inbox className="w-6 h-6" />}
          </div>
          <h4 className="text-sm font-bold text-slate-800">{emptyTitle}</h4>
          <p className="text-xs text-slate-500 mt-1">{emptySubtitle}</p>
        </div>
      )}
    </div>
  );

  return (
    <div className={`flex flex-col min-h-0 flex-1 w-full space-y-3 ${className}`}>
      {/* Toolbar: Search/Filters (when enabled) + Sort & Cards|Table Switcher */}
      {showBar && (
        <div className="shrink-0 bg-white px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-lg border border-slate-200/90 shadow-2xs flex flex-wrap gap-2.5 items-center justify-between [&_button]:!rounded-lg [&_a]:!rounded-lg [&_input]:!rounded-lg [&_select]:!rounded-lg">
          {hasSearchOrSlots ? (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 min-w-[200px]">
              {filterSlot && <div className="shrink-0">{filterSlot}</div>}

              {searchable && (
                <div className="relative flex-1 min-w-[180px] max-w-md">
                  <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input
                    type="text"
                    placeholder={searchPlaceholder}
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full pl-9 pr-4 py-2 bg-slate-50 hover:bg-slate-50/80 focus:bg-white border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-500/20 transition-all"
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3 text-xs text-slate-600 font-medium">
              <span>
                <strong className="text-slate-900 font-bold">{totalItems}</strong>{' '}
                {totalItems === 1 ? 'record' : 'records'}
              </span>

              {effectiveViewMode === 'cards' && sortableColumns.length > 0 && (
                <div className="hidden sm:flex items-center space-x-1.5 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1">
                  <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                  <select
                    value={sortKey || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (!val) {
                        setSortKey(null);
                      } else {
                        setSortKey(val);
                        setSortOrder('asc');
                      }
                    }}
                    aria-label="Sort records"
                    className="bg-transparent text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer pr-1"
                  >
                    <option value="">Sort by default</option>
                    {sortableColumns.map((col) => (
                      <option key={col.key} value={col.key}>
                        {typeof col.header === 'string' ? col.header : col.key}
                      </option>
                    ))}
                  </select>
                  {sortKey && (
                    <button
                      type="button"
                      onClick={() => setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
                      className="text-[#0052CC] hover:text-[#003D99] font-bold px-1 cursor-pointer"
                      title={`Order: ${sortOrder.toUpperCase()}`}
                    >
                      {sortOrder === 'asc' ? '↑' : '↓'}
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="flex items-center space-x-2 shrink-0 ml-auto">
            {actionsSlot && <div className="flex items-center space-x-2">{actionsSlot}</div>}

            {showViewToggle && (
              <div className="hidden md:flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                <button
                  type="button"
                  onClick={() => setViewMode('cards')}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    effectiveViewMode === 'cards'
                      ? 'bg-white text-[#0052CC] shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                  title="Card Layout"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Cards</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    effectiveViewMode === 'table'
                      ? 'bg-white text-[#0052CC] shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                  title="Table Layout"
                >
                  <TableIcon className="w-3.5 h-3.5" />
                  <span>Table</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className="flex-1 min-h-0 flex flex-col bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
        {loading || paginatedData.length === 0 ? (
          renderEmptyOrLoading()
        ) : (
          <>
            {/* Mobile & Tablet (< md): Always Card Layout for crisp zero-horizontal-scroll readability */}
            <div className="md:hidden flex-1 min-h-0 flex flex-col">{renderCardsSection()}</div>

            {/* Desktop (>= md): Card Layout by default, or Table Layout when toggled */}
            <div className="hidden md:flex flex-1 min-h-0 flex-col">
              {effectiveViewMode === 'cards' ? (
                renderCardsSection()
              ) : (
                <div className="flex-1 min-h-0 overflow-y-auto overflow-x-auto relative">
                  <table className="w-full text-left text-sm text-slate-700 border-collapse">
                    <thead className="bg-slate-50 sticky top-0 z-20 shadow-xs border-b border-slate-200">
                      <tr>
                        {columns.map((col) => {
                          const isSorted = sortKey === col.key;
                          return (
                            <th
                              key={col.key}
                              onClick={() => handleSort(col.key, col.sortable)}
                              className={`sticky top-0 z-20 bg-slate-50 py-3.5 px-4 select-none border-b border-slate-200 ${getAlignmentClass(
                                col.align
                              )} ${
                                col.sortable ? 'cursor-pointer hover:bg-slate-100/90 transition-colors' : ''
                              } ${col.headerClassName || ''}`}
                            >
                              <div
                                className={`flex items-center space-x-1.5 ${
                                  col.align === 'center'
                                    ? 'justify-center'
                                    : col.align === 'right'
                                    ? 'justify-end'
                                    : 'justify-start'
                                }`}
                              >
                                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                                  {col.header}
                                </span>
                                {col.sortable && (
                                  <span className="text-slate-400">
                                    {isSorted ? (
                                      sortOrder === 'asc' ? (
                                        <ArrowUp className="w-3.5 h-3.5 text-[#0066FF]" />
                                      ) : (
                                        <ArrowDown className="w-3.5 h-3.5 text-[#0066FF]" />
                                      )
                                    ) : (
                                      <ArrowUpDown className="w-3.5 h-3.5 opacity-40 hover:opacity-100" />
                                    )}
                                  </span>
                                )}
                              </div>
                            </th>
                          );
                        })}
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                      {paginatedData.map((row, index) => {
                        const key = keyExtractor(row, index);
                        const globalIndex = (safePage - 1) * pageSize + index;
                        return (
                          <tr
                            key={key}
                            className="hover:bg-slate-50/70 transition-colors group"
                          >
                            {columns.map((col) => (
                              <td
                                key={col.key}
                                className={`py-3.5 px-4 text-xs ${getAlignmentClass(col.align)} ${
                                  col.className || ''
                                }`}
                              >
                                {renderCellValue(col, row, globalIndex)}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}

        {/* Pinned Pagination Footer */}
        {!loading && totalItems > 0 && (
          <div className="shrink-0 p-3.5 sm:px-5 sm:py-3.5 bg-slate-50/70 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
            <div className="font-medium">
              Showing <span className="font-bold text-slate-900">{(safePage - 1) * pageSize + 1}</span> to{' '}
              <span className="font-bold text-slate-900">
                {Math.min(safePage * pageSize, totalItems)}
              </span>{' '}
              of <span className="font-bold text-slate-900">{totalItems}</span> entries
            </div>

            {totalPages > 1 && (
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={safePage === 1}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed text-slate-700 transition-colors flex items-center space-x-1"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((page) => {
                    return (
                      page === 1 ||
                      page === totalPages ||
                      Math.abs(page - safePage) <= 1
                    );
                  })
                  .map((page, idx, arr) => {
                    const prevPage = arr[idx - 1];
                    const showEllipsis = prevPage && page - prevPage > 1;

                    return (
                      <React.Fragment key={page}>
                        {showEllipsis && <span className="px-1 text-slate-400">...</span>}
                        <button
                          onClick={() => setCurrentPage(page)}
                          className={`w-7 h-7 rounded-lg text-xs font-bold transition-colors ${
                            safePage === page
                              ? 'bg-[#0066FF] text-white shadow-xs'
                              : 'bg-white hover:bg-slate-100 border border-slate-200 text-slate-700'
                          }`}
                        >
                          {page}
                        </button>
                      </React.Fragment>
                    );
                  })}

                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={safePage === totalPages}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed text-slate-700 transition-colors flex items-center space-x-1"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
