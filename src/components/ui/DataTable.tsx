"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
} from "lucide-react";

export interface ColumnDef<T> {
  key: string;
  header: React.ReactNode;
  sortable?: boolean;
  align?: "left" | "right" | "center";
  width?: string;
  render: (row: T, index: number) => React.ReactNode;
}

export interface RowAction<T> {
  label: string;
  onClick: (row: T) => void;
  danger?: boolean;
}

interface DataTableProps<T> {
  columns: ColumnDef<T>[];
  data: T[];
  rowKey: (row: T) => string;
  selectable?: boolean;
  selectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
  bulkActions?: React.ReactNode;
  sortKey?: string;
  sortDir?: "asc" | "desc";
  onSortChange?: (key: string) => void;
  rowActions?: (row: T) => RowAction<T>[];
  page?: number;
  pageSize?: number;
  totalCount?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  highlightFirstRow?: boolean;
  emptyContent?: React.ReactNode;
  className?: string;
}

export function DataTable<T>({
  columns,
  data,
  rowKey,
  selectable = false,
  selectedKeys = [],
  onSelectionChange,
  bulkActions,
  sortKey,
  sortDir = "asc",
  onSortChange,
  rowActions,
  page = 1,
  pageSize = 25,
  totalCount,
  onPageChange,
  onPageSizeChange,
  highlightFirstRow = false,
  emptyContent,
  className = "",
}: DataTableProps<T>) {
  const [openActionRow, setOpenActionRow] = useState<string | null>(null);
  const total = totalCount ?? data.length;
  const startIdx = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const endIdx = Math.min(page * pageSize, total);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const allKeys = data.map(rowKey);
  const allSelected =
    allKeys.length > 0 && allKeys.every((k) => selectedKeys.includes(k));

  const toggleAll = () => {
    if (!onSelectionChange) return;
    if (allSelected) {
      onSelectionChange([]);
    } else {
      onSelectionChange(allKeys);
    }
  };

  const toggleRow = (key: string) => {
    if (!onSelectionChange) return;
    if (selectedKeys.includes(key)) {
      onSelectionChange(selectedKeys.filter((k) => k !== key));
    } else {
      onSelectionChange([...selectedKeys, key]);
    }
  };

  return (
    <div className={`bg-white rounded-lg border border-border-200/80 ${className}`}>
      {selectable && selectedKeys.length > 0 && (
        <div className="px-4 py-2.5 bg-blue-50 border-b border-border-200 flex items-center justify-between text-[13px]">
          <span className="font-semibold text-blue-600">
            {selectedKeys.length} selected
          </span>
          <div className="flex items-center gap-2">{bulkActions}</div>
        </div>
      )}

      <div className="overflow-x-auto thin-scrollbar">
        <table className="w-full border-collapse text-left">
          <thead className="sticky top-0 bg-white z-10 border-b border-border-200">
            <tr>
              {selectable && (
                <th className="w-11 px-4 py-3.5">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    aria-label="Select all rows"
                    className="w-4 h-4 rounded border-border-300 accent-blue-600 cursor-pointer"
                  />
                </th>
              )}
              {columns.map((col) => {
                const isSorted = sortKey === col.key;
                return (
                  <th
                    key={col.key}
                    style={{ width: col.width }}
                    className={`px-4 py-3.5 text-[13px] leading-[18px] font-bold text-text-900 whitespace-nowrap ${
                      col.align === "right"
                        ? "text-right"
                        : col.align === "center"
                          ? "text-center"
                          : "text-left"
                    }`}
                  >
                    {col.sortable && onSortChange ? (
                      <button
                        type="button"
                        onClick={() => onSortChange(col.key)}
                        className="inline-flex items-center gap-1 hover:text-blue-600 cursor-pointer"
                      >
                        <span>{col.header}</span>
                        {isSorted ? (
                          sortDir === "asc" ? (
                            <ArrowUp className="w-3.5 h-3.5 text-blue-600" />
                          ) : (
                            <ArrowDown className="w-3.5 h-3.5 text-blue-600" />
                          )
                        ) : (
                          <ArrowUpDown className="w-3.5 h-3.5 text-text-400" />
                        )}
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
              {rowActions && (
                <th className="w-14 px-4 py-3.5 text-[13px] leading-[18px] font-bold text-text-900 text-right">
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={
                    columns.length + (selectable ? 1 : 0) + (rowActions ? 1 : 0)
                  }
                  className="px-4 py-10 text-center text-[14px] text-text-500"
                >
                  {emptyContent ?? "No records found"}
                </td>
              </tr>
            ) : (
              data.map((row, idx) => {
                const key = rowKey(row);
                const isSelected = selectedKeys.includes(key);
                const actions = rowActions ? rowActions(row) : [];
                return (
                  <tr
                    key={key}
                    className={`border-b border-border-200 last:border-b-0 transition-colors ${
                      highlightFirstRow && idx === 0
                        ? "bg-blue-50/70"
                        : isSelected
                          ? "bg-blue-50/40"
                          : "hover:bg-bg-hover/60"
                    }`}
                  >
                    {selectable && (
                      <td className="px-4 py-3.5 align-middle">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleRow(key)}
                          aria-label={`Select row ${key}`}
                          className="w-4 h-4 rounded border-border-300 accent-blue-600 cursor-pointer"
                        />
                      </td>
                    )}
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={`px-4 py-3.5 text-[14px] leading-5 text-text-700 align-middle ${
                          col.align === "right"
                            ? "text-right"
                            : col.align === "center"
                              ? "text-center"
                              : "text-left"
                        }`}
                      >
                        {col.render(row, idx)}
                      </td>
                    ))}
                    {rowActions && (
                      <td className="px-4 py-3.5 text-right align-middle relative">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenActionRow(openActionRow === key ? null : key)
                          }
                          aria-label="Row actions"
                          className="p-1.5 rounded-full hover:bg-bg-hover text-text-700 cursor-pointer"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                        {openActionRow === key && (
                          <>
                            <div
                              className="fixed inset-0 z-20"
                              onClick={() => setOpenActionRow(null)}
                            />
                            <div className="absolute right-4 top-11 z-30 w-40 bg-white rounded-md shadow-dropdown border border-border-200 py-1 text-left">
                              {actions.map((act) => (
                                <button
                                  key={act.label}
                                  type="button"
                                  onClick={() => {
                                    setOpenActionRow(null);
                                    act.onClick(row);
                                  }}
                                  className={`w-full px-3.5 py-2 text-[13px] hover:bg-bg-hover cursor-pointer text-left ${
                                    act.danger ? "text-red-600" : "text-text-900"
                                  }`}
                                >
                                  {act.label}
                                </button>
                              ))}
                            </div>
                          </>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {(onPageChange || onPageSizeChange) && (
        <div className="px-4 py-3 border-t border-border-200 flex items-center justify-end gap-6 text-[13px] text-text-700">
          <div className="flex items-center gap-2">
            <span>Items per page</span>
            <select
              aria-label="Items per page"
              value={pageSize}
              onChange={(e) => onPageSizeChange?.(Number(e.target.value))}
              className="border border-border-200 rounded px-2 py-1 text-[13px] bg-white cursor-pointer"
            >
              {[10, 25, 50, 100].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            {startIdx}-{endIdx} of {total}
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => onPageChange?.(page - 1)}
              aria-label="Previous page"
              className="p-1 rounded hover:bg-bg-hover disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => onPageChange?.(page + 1)}
              aria-label="Next page"
              className="p-1 rounded hover:bg-bg-hover disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
