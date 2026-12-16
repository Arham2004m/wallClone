"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface TabItem {
  id: string;
  label: string;
  count?: number | string;
}

interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  scrollable?: boolean;
  uppercase?: boolean;
  className?: string;
}

export function Tabs({
  items,
  activeId,
  onChange,
  scrollable = false,
  uppercase = false,
  className = "",
}: TabsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dx: number) => {
    scrollRef.current?.scrollBy({ left: dx, behavior: "smooth" });
  };

  return (
    <div className={`relative border-b border-border-200 flex items-center ${className}`}>
      {scrollable && (
        <button
          type="button"
          onClick={() => scrollBy(-160)}
          aria-label="Scroll tabs left"
          className="shrink-0 w-7 h-9 flex items-center justify-center text-text-500 hover:text-text-900 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      )}
      <div
        ref={scrollRef}
        role="tablist"
        className="flex items-center gap-6 overflow-x-auto no-scrollbar"
      >
        {items.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => onChange(tab.id)}
              className={`relative py-2.5 px-1 text-[14px] leading-5 whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                uppercase ? "uppercase tracking-wide text-[13px]" : ""
              } ${
                isActive
                  ? "font-bold text-text-900"
                  : "font-normal text-text-700 hover:text-text-900"
              }`}
            >
              <span>
                {tab.label}
                {tab.count !== undefined && ` (${tab.count})`}
              </span>
              {isActive && (
                <span className="absolute left-0 right-0 bottom-0 h-[3px] bg-blue-600 rounded-t-sm" />
              )}
            </button>
          );
        })}
      </div>
      {scrollable && (
        <button
          type="button"
          onClick={() => scrollBy(160)}
          aria-label="Scroll tabs right"
          className="shrink-0 w-7 h-9 flex items-center justify-center text-text-500 hover:text-text-900 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
