"use client";

import React from "react";
import { Info, ArrowUp, ArrowDown } from "lucide-react";

export interface KpiCell {
  label: string;
  value: string | number;
  info?: string;
  icon?: React.ReactNode;
  delta?: string;
  deltaDirection?: "up" | "down";
  helper?: React.ReactNode;
}

interface KpiStripProps {
  cells: KpiCell[];
  className?: string;
}

export function KpiStrip({ cells, className = "" }: KpiStripProps) {
  return (
    <div
      className={`bg-white rounded-lg shadow-card border border-border-200/70 overflow-x-auto thin-scrollbar ${className}`}
    >
      <div className="flex items-stretch min-w-max">
        {cells.map((cell, idx) => (
          <div
            key={cell.label + idx}
            className={`flex-1 min-w-[200px] px-6 py-4 flex items-center gap-3.5 ${
              idx > 0 ? "border-l border-border-200" : ""
            }`}
          >
            {cell.icon && (
              <div className="w-9 h-9 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                {cell.icon}
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[12px] leading-4 text-text-500">
                <span className="truncate">{cell.label}</span>
                {cell.info && (
                  <span title={cell.info} className="text-text-400 hover:text-text-700 cursor-help">
                    <Info className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-[24px] leading-[32px] font-bold text-text-900">
                  {cell.value}
                </span>
                {cell.delta && (
                  <span
                    className={`inline-flex items-center gap-0.5 text-[12px] font-semibold ${
                      cell.deltaDirection === "down" ? "text-red-600" : "text-green-600"
                    }`}
                  >
                    {cell.deltaDirection === "down" ? (
                      <ArrowDown className="w-3 h-3" />
                    ) : (
                      <ArrowUp className="w-3 h-3" />
                    )}
                    {cell.delta}
                  </span>
                )}
              </div>
              {cell.helper && (
                <div className="mt-0.5 text-[12px] leading-4 text-text-500">{cell.helper}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface KpiCardProps {
  label: string;
  value: string | number;
  info?: string;
  helper?: string;
  className?: string;
}

export function KpiCard({ label, value, info, helper, className = "" }: KpiCardProps) {
  return (
    <div className={`bg-white rounded-lg shadow-card p-5 border border-border-200/70 ${className}`}>
      <div className="flex items-center gap-1.5 text-[13px] leading-4 text-text-700 font-medium">
        <span>{label}</span>
        {info && (
          <span title={info} className="text-text-400 hover:text-text-700 cursor-help">
            <Info className="w-3.5 h-3.5" />
          </span>
        )}
      </div>
      <div className="mt-2 text-[26px] leading-[32px] font-bold text-text-900">{value}</div>
      {helper && <div className="mt-1.5 text-[12px] leading-4 text-text-500">{helper}</div>}
    </div>
  );
}
