"use client";

import React from "react";
import { ChevronDown } from "lucide-react";

export type ButtonVariant = "primary" | "outline" | "link" | "icon";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  hasDropdown?: boolean;
  iconLeft?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-blue-600 text-white hover:bg-[#0044b8] active:bg-[#003a9e] disabled:bg-border-200 disabled:text-text-400 rounded-full font-bold",
  outline:
    "bg-white border border-border-300 text-text-900 hover:bg-bg-hover active:bg-border-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-full font-bold",
  link: "bg-transparent text-blue-500 underline hover:text-blue-600 font-semibold px-0 rounded-sm",
  icon: "bg-transparent text-text-700 hover:bg-bg-hover active:bg-border-200 rounded-full p-2",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-4 text-[13px]",
  md: "h-9 px-5 text-[14px]",
  lg: "h-10 px-6 text-[14px]",
};

export function Button({
  variant = "primary",
  size = "md",
  hasDropdown = false,
  iconLeft,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const sizeCls =
    variant === "link" || variant === "icon" ? "" : sizeClasses[size];

  return (
    <button
      type={props.type ?? "button"}
      className={`inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeCls} ${className}`}
      {...props}
    >
      {iconLeft}
      {children}
      {hasDropdown && <ChevronDown className="w-4 h-4 -mr-0.5" strokeWidth={2} />}
    </button>
  );
}
