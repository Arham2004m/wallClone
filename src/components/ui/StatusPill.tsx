import React from "react";
import { CheckCircle2 } from "lucide-react";

export type StatusPillVariant =
  | "published"
  | "unpublished"
  | "new"
  | "processed"
  | "outOfStock"
  | "inTransit"
  | "enrolled"
  | "success"
  | "warning"
  | "neutral";

interface StatusPillProps {
  variant: StatusPillVariant;
  label: string;
  className?: string;
}

const pillStyles: Record<StatusPillVariant, string> = {
  published: "bg-green-50 text-green-600",
  processed: "bg-green-50 text-green-600",
  success: "bg-green-50 text-green-600",
  unpublished: "bg-yellow-50 text-yellow-700",
  warning: "bg-yellow-50 text-yellow-700",
  new: "bg-blue-50 text-blue-600",
  outOfStock: "bg-red-50 text-red-600",
  inTransit: "bg-white border border-border-300 text-text-700",
  enrolled: "bg-white border border-border-300 text-green-600",
  neutral: "bg-bg-hover text-text-700",
};

export function StatusPill({ variant, label, className = "" }: StatusPillProps) {
  const showCheck = variant === "enrolled" || variant === "success";
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[12px] leading-4 font-semibold whitespace-nowrap ${pillStyles[variant]} ${className}`}
    >
      {showCheck && <CheckCircle2 className="w-3.5 h-3.5 text-green-600" strokeWidth={2} />}
      {label}
    </span>
  );
}
