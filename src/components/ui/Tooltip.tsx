"use client";

import React from "react";

interface TooltipProps {
  open: boolean;
  onClose?: () => void;
  children: React.ReactNode;
  className?: string;
}

export function Tooltip({ open, onClose, children, className = "" }: TooltipProps) {
  if (!open) return null;
  return (
    <div
      className={`relative bg-[#2E2F32] text-white text-[13px] leading-5 rounded-md px-4 py-3 shadow-dropdown max-w-[260px] z-30 ${className}`}
    >
      <div>{children}</div>
      {onClose && (
        <div className="mt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="text-[12px] font-semibold underline text-white/90 hover:text-white cursor-pointer"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
