"use client";

import React, { useState } from "react";
import { AlertTriangle, Info, Lightbulb, MessageSquareText, X } from "lucide-react";
import { Button } from "./Button";

export type BannerVariant = "info" | "tip" | "warning" | "notice" | "feedback";

interface BannerProps {
  variant?: BannerVariant;
  title?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
  dismissKey?: string;
  onDismiss?: () => void;
  className?: string;
}

export function Banner({
  variant = "info",
  title,
  children,
  action,
  dismissKey,
  onDismiss,
  className = "",
}: BannerProps) {
  const [dismissed, setDismissed] = useState(() => {
    if (dismissKey && typeof window !== "undefined") {
      return window.localStorage.getItem(`banner_dismissed_${dismissKey}`) === "1";
    }
    return false;
  });

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    if (dismissKey && typeof window !== "undefined") {
      window.localStorage.setItem(`banner_dismissed_${dismissKey}`, "1");
    }
    onDismiss?.();
  };

  if (variant === "notice") {
    return (
      <div
        className={`bg-white border border-border-200 border-l-4 border-l-text-900 rounded px-4 py-3 flex items-start gap-3 text-[13px] leading-5 text-text-700 ${className}`}
      >
        <Info className="w-4 h-4 text-text-700 shrink-0 mt-0.5" />
        <div className="flex-1">{children}</div>
      </div>
    );
  }

  if (variant === "feedback") {
    return (
      <div
        className={`bg-white rounded-lg shadow-card border border-border-200/70 px-6 py-4 flex items-center justify-between gap-4 ${className}`}
      >
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
            <MessageSquareText className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            {title && (
              <div className="text-[15px] font-bold text-text-900">{title}</div>
            )}
            <div className="text-[13px] text-text-500">{children}</div>
          </div>
        </div>
        {action && <div className="flex items-center gap-4 shrink-0">{action}</div>}
      </div>
    );
  }

  const styles: Record<"info" | "tip" | "warning", string> = {
    info: "bg-blue-50 border border-blue-200/70 text-text-900",
    tip: "bg-blue-50 border border-blue-200/70 text-text-900",
    warning: "bg-yellow-50 border border-yellow-400/40 border-l-4 border-l-yellow-400 text-text-900",
  };

  const IconComp =
    variant === "warning" ? AlertTriangle : variant === "tip" ? Lightbulb : Info;
  const iconColor =
    variant === "warning" ? "text-yellow-700" : "text-blue-600";

  return (
    <div
      className={`rounded-lg px-4 py-3 flex items-center justify-between gap-4 ${styles[variant]} ${className}`}
    >
      <div className="flex items-start gap-3 min-w-0">
        <div className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center shrink-0 mt-0.5">
          <IconComp className={`w-4 h-4 ${iconColor}`} />
        </div>
        <div className="text-[13px] leading-5 min-w-0">
          {title && <div className="font-bold text-text-900">{title}</div>}
          <div className="text-text-700">{children}</div>
        </div>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        {action}
        {(dismissKey || onDismiss) && (
          <Button
            variant="icon"
            onClick={handleDismiss}
            aria-label="Dismiss banner"
            className="p-1"
          >
            <X className="w-4 h-4 text-text-500" />
          </Button>
        )}
      </div>
    </div>
  );
}
