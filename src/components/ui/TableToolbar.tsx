"use client";

import React from "react";
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  Columns3,
  CloudDownload,
  RefreshCw,
  X,
  Star,
} from "lucide-react";
import { Button } from "./Button";

export interface SearchFieldOption {
  value: string;
  label: string;
}

interface TableToolbarProps {
  searchFields?: SearchFieldOption[];
  selectedField?: string;
  onFieldChange?: (val: string) => void;
  searchValue: string;
  onSearchChange: (val: string) => void;
  searchPlaceholder?: string;
  onFiltersClick?: () => void;
  onSortClick?: () => void;
  columnsCount?: number;
  columnsLabel?: string;
  onColumnsClick?: () => void;
  onDownloadClick?: () => void;
  downloadLabel?: string;
  onRefreshClick?: () => void;
  customerFavoritesActive?: boolean;
  onCustomerFavoritesToggle?: () => void;
  activeChips?: { id: string; label: string }[];
  onRemoveChip?: (id: string) => void;
  extraRight?: React.ReactNode;
  className?: string;
}

export function TableToolbar({
  searchFields,
  selectedField,
  onFieldChange,
  searchValue,
  onSearchChange,
  searchPlaceholder = "Search",
  onFiltersClick,
  onSortClick,
  columnsCount,
  columnsLabel = "Columns",
  onColumnsClick,
  onDownloadClick,
  downloadLabel = "Download",
  onRefreshClick,
  customerFavoritesActive,
  onCustomerFavoritesToggle,
  activeChips,
  onRemoveChip,
  extraRight,
  className = "",
}: TableToolbarProps) {
  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center gap-2.5 flex-wrap">
        {/* Joined field-select + search input */}
        <div className="flex-1 min-w-[280px] flex items-center h-10 bg-white border border-text-400 rounded focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600 overflow-hidden">
          {searchFields && searchFields.length > 0 && (
            <select
              aria-label="Search field"
              value={selectedField ?? searchFields[0].value}
              onChange={(e) => onFieldChange?.(e.target.value)}
              className="h-full pl-3 pr-7 bg-white border-r border-border-200 text-[13px] font-medium text-text-900 focus:outline-none cursor-pointer"
            >
              {searchFields.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          )}
          <div className="flex-1 flex items-center h-full px-3 gap-2">
            <Search className="w-4 h-4 text-text-500 shrink-0" strokeWidth={1.75} />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full h-full bg-transparent text-[14px] text-text-900 placeholder:text-text-500 focus:outline-none"
            />
            {searchValue && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="text-text-400 hover:text-text-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {onCustomerFavoritesToggle && (
          <Button
            variant="outline"
            size="md"
            onClick={onCustomerFavoritesToggle}
            className={customerFavoritesActive ? "border-blue-600 bg-blue-50 text-blue-600" : ""}
            iconLeft={
              <Star
                className={`w-4 h-4 ${
                  customerFavoritesActive ? "fill-yellow-400 text-yellow-400" : "text-text-700"
                }`}
              />
            }
          >
            Customer Favorites
          </Button>
        )}

        {onFiltersClick && (
          <Button
            variant="outline"
            size="md"
            onClick={onFiltersClick}
            iconLeft={<SlidersHorizontal className="w-4 h-4" strokeWidth={1.75} />}
          >
            Filters
          </Button>
        )}

        {onSortClick && (
          <Button
            variant="outline"
            size="md"
            onClick={onSortClick}
            iconLeft={<ArrowUpDown className="w-4 h-4" strokeWidth={1.75} />}
          >
            Sort
          </Button>
        )}

        {onColumnsClick && (
          <Button
            variant="outline"
            size="md"
            onClick={onColumnsClick}
            iconLeft={<Columns3 className="w-4 h-4" strokeWidth={1.75} />}
          >
            {columnsLabel}
            {columnsCount !== undefined ? ` (${columnsCount})` : ""}
          </Button>
        )}

        {onDownloadClick && (
          <Button
            variant="outline"
            size="md"
            onClick={onDownloadClick}
            iconLeft={<CloudDownload className="w-4 h-4" strokeWidth={1.75} />}
          >
            {downloadLabel}
          </Button>
        )}

        {onRefreshClick && (
          <Button
            variant="outline"
            size="md"
            onClick={onRefreshClick}
            iconLeft={<RefreshCw className="w-4 h-4" strokeWidth={1.75} />}
          >
            Refresh
          </Button>
        )}

        {extraRight}
      </div>

      {activeChips && activeChips.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          {activeChips.map((chip) => (
            <span
              key={chip.id}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 text-blue-600 text-[12px] font-semibold"
            >
              {chip.label}
              {onRemoveChip && (
                <button
                  type="button"
                  onClick={() => onRemoveChip(chip.id)}
                  aria-label={`Remove ${chip.label}`}
                  className="hover:text-text-900 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
