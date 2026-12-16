"use client";

import React from "react";
import { Calendar, ChevronDown } from "lucide-react";

interface DateRangeButtonProps {
  range?: string;
  onClick?: () => void;
  className?: string;
}

export function DateRangeButton({
  range = "Nov 30, 2025 - Dec 29, 2025",
  onClick,
  className = "",
}: DateRangeButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-9 px-3.5 bg-white border border-border-300 rounded-full inline-flex items-center gap-2 text-[13px] font-semibold text-text-900 hover:bg-bg-hover cursor-pointer transition-colors ${className}`}
    >
      <Calendar className="w-4 h-4 text-text-700" strokeWidth={1.75} />
      <span>{range}</span>
      <ChevronDown className="w-3.5 h-3.5 text-text-500" />
    </button>
  );
}
