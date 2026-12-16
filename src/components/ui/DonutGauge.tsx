import React from "react";

interface DonutGaugeProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
}

export function DonutGauge({
  percent,
  size = 160,
  strokeWidth = 14,
  color = "#DE1C24",
}: DonutGaugeProps) {
  const radius = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2 + 8;
  // Semicircle arc (180 degrees)
  const circumference = Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percent));
  const dashOffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative inline-flex flex-col items-center">
      <svg width={size} height={size * 0.62} viewBox={`0 0 ${size} ${size * 0.62}`}>
        <path
          d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
          fill="none"
          stroke="#E3E4E5"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <path
          d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <div className="absolute bottom-1 inset-x-0 text-center">
        <span className="text-[28px] leading-8 font-bold text-text-900">
          {clamped}%
        </span>
      </div>
    </div>
  );
}
