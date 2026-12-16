"use client";

import React, { useState } from "react";

export interface DropdownOption {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

interface DropdownProps {
  trigger: React.ReactNode;
  options: DropdownOption[];
  align?: "left" | "right";
  className?: string;
}

export function Dropdown({
  trigger,
  options,
  align = "right",
  className = "",
}: DropdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`relative inline-block ${className}`}>
      <div onClick={() => setOpen((o) => !o)}>{trigger}</div>
      {open && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} />
          <div
            className={`absolute top-full mt-1.5 z-30 min-w-[190px] bg-white rounded-md shadow-dropdown border border-border-200 py-1.5 ${
              align === "right" ? "right-0" : "left-0"
            }`}
          >
            {options.map((opt) => (
              <button
                key={opt.label}
                type="button"
                disabled={opt.disabled}
                onClick={() => {
                  setOpen(false);
                  opt.onClick();
                }}
                className="w-full px-4 py-2 text-left text-[13px] text-text-900 hover:bg-bg-hover disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
