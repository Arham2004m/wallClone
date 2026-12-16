import React from "react";

export function Skeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse bg-border-200/80 rounded ${className}`}
      aria-hidden="true"
    />
  );
}

export function TableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="bg-white rounded-lg border border-border-200 p-6 space-y-4">
      <div className="flex gap-4">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-24 ml-auto" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 pt-3 border-t border-border-200">
          <Skeleton className="h-10 w-10 rounded" />
          <Skeleton className="h-4 w-64" />
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-5 w-20 rounded-full ml-auto" />
        </div>
      ))}
    </div>
  );
}
