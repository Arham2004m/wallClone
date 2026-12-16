"use client";

import React from "react";
import { Info } from "lucide-react";

interface PageHeaderProps {
  title: string;
  infoTooltip?: string;
  subtitle?: React.ReactNode;
  rightTopNote?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  infoTooltip,
  subtitle,
  rightTopNote,
  actions,
  className = "",
}: PageHeaderProps) {
  return (
    <div className={`flex items-start justify-between gap-6 mb-5 ${className}`}>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h1 className="text-[32px] leading-[40px] font-bold text-text-900 tracking-[-0.01em]">
            {title}
          </h1>
          {infoTooltip && (
            <span title={infoTooltip} className="inline-flex text-text-500 hover:text-text-900 cursor-help">
              <Info className="w-4 h-4" strokeWidth={1.75} />
            </span>
          )}
        </div>
        {subtitle && (
          <div className="mt-1 text-[14px] leading-5 text-text-500">{subtitle}</div>
        )}
      </div>
      {(actions || rightTopNote) && (
        <div className="flex flex-col items-end gap-1 shrink-0">
          {rightTopNote && (
            <div className="text-[12px] leading-4 text-text-500">{rightTopNote}</div>
          )}
          {actions && <div className="flex items-center gap-3">{actions}</div>}
        </div>
      )}
    </div>
  );
}
