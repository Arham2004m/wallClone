import React from "react";
import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  count?: number;
  size?: number;
  showValue?: boolean;
}

export function StarRating({
  rating,
  count,
  size = 14,
  showValue = false,
}: StarRatingProps) {
  return (
    <span className="inline-flex items-center gap-1">
      <span className="inline-flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => {
          const filled = i <= Math.round(rating);
          return (
            <Star
              key={i}
              style={{ width: size, height: size }}
              className={
                filled
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-none text-border-300"
              }
              strokeWidth={1.75}
            />
          );
        })}
      </span>
      {showValue && (
        <span className="text-[13px] font-semibold text-text-900 ml-0.5">
          {rating.toFixed(1)}
        </span>
      )}
      {count !== undefined && (
        <span className="text-[12px] text-text-500">({count})</span>
      )}
    </span>
  );
}
