import React from "react";
import { Star } from "lucide-react";

const variants = [
  { bg: "#F4F5F8", primary: "#6D5B97", secondary: "#C5B9E0", shape: "tape" },
  { bg: "#EEF6EE", primary: "#2E7D32", secondary: "#A5D6A7", shape: "box" },
  { bg: "#FFF8E1", primary: "#2E7D32", secondary: "#FFD54F", shape: "shaker" },
  { bg: "#F3E5F5", primary: "#6A1B9A", secondary: "#F48FB1", shape: "pouch" },
  { bg: "#FFF3E0", primary: "#E65100", secondary: "#FFB74D", shape: "bag" },
];

export function ProductThumb({
  index = 0,
  favorite = false,
  size = 40,
}: {
  index?: number;
  favorite?: boolean;
  size?: number;
}) {
  const v = variants[Math.abs(index) % variants.length];
  return (
    <div
      className="relative shrink-0 rounded border border-border-200 flex items-center justify-center overflow-hidden"
      style={{ width: size, height: size, backgroundColor: v.bg }}
    >
      <svg width={size * 0.78} height={size * 0.78} viewBox="0 0 32 32" fill="none">
        {v.shape === "tape" && (
          <>
            <circle cx="14" cy="17" r="9" fill={v.primary} />
            <circle cx="14" cy="17" r="4" fill="#FFFFFF" />
            <path d="M19 10H27V18H21" fill={v.secondary} />
          </>
        )}
        {v.shape === "box" && (
          <>
            <rect x="4" y="8" width="24" height="16" rx="2" fill={v.primary} />
            <rect x="6" y="11" width="20" height="5" rx="1" fill={v.secondary} />
            <rect x="8" y="18" width="12" height="2.5" rx="1" fill="#FFFFFF" opacity="0.85" />
          </>
        )}
        {v.shape === "shaker" && (
          <>
            <rect x="10" y="5" width="12" height="4" rx="1.5" fill={v.primary} />
            <rect x="9" y="9" width="14" height="18" rx="2.5" fill="#FFFFFF" stroke={v.primary} strokeWidth="1.5" />
            <rect x="10" y="13" width="12" height="7" fill={v.secondary} />
          </>
        )}
        {v.shape === "pouch" && (
          <>
            <rect x="6" y="6" width="20" height="20" rx="3" fill={v.primary} />
            <circle cx="16" cy="15" r="5" fill={v.secondary} />
            <rect x="9" y="21" width="14" height="2.5" rx="1" fill="#FFFFFF" />
          </>
        )}
        {v.shape === "bag" && (
          <>
            <path d="M8 7H24L26 25H6L8 7Z" fill={v.secondary} stroke={v.primary} strokeWidth="1.5" />
            <circle cx="16" cy="16" r="4.5" fill={v.primary} />
          </>
        )}
      </svg>
      {favorite && (
        <span
          title="Customer Favorite"
          className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-white shadow flex items-center justify-center"
        >
          <Star className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" />
        </span>
      )}
    </div>
  );
}
