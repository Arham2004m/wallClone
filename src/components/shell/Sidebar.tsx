"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  FileText,
  Tag,
  ShoppingCart,
  Package,
  CreditCard,
  CheckCircle2,
  BarChart2,
  Rocket,
  Target,
  LayoutGrid,
  ArrowLeftToLine,
  ArrowRightFromLine,
} from "lucide-react";
import { navSections } from "@/config/navigation";

const sectionIcons: Record<
  string,
  React.ComponentType<{ className?: string; strokeWidth?: number; fill?: string }>
> = {
  home: Home,
  catalog: FileText,
  pricing: Tag,
  orders: ShoppingCart,
  fulfillment: Package,
  payments: CreditCard,
  performance: CheckCircle2,
  analytics: BarChart2,
  growth: Rocket,
  advertising: Target,
  apps: LayoutGrid,
};

const fillableIcons = new Set([
  "home",
  "pricing",
  "orders",
  "payments",
  "apps",
]);

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function Sidebar({ collapsed, onToggleCollapse }: SidebarProps) {
  const pathname = usePathname();

  const isSectionActive = (href: string, subItems?: { href: string }[]) => {
    if (pathname === href) return true;
    if (href !== "/home" && pathname.startsWith(href + "/")) return true;
    return (
      subItems?.some(
        (s) => pathname === s.href || pathname.startsWith(s.href + "/")
      ) ?? false
    );
  };

  return (
    <aside
      className={`fixed top-[54px] bottom-0 left-0 bg-white border-r border-border-200 z-30 flex flex-col transition-all duration-150 ${
        collapsed ? "w-16" : "w-[236px]"
      }`}
    >
      <nav className="flex-1 overflow-y-auto thin-scrollbar py-2.5">
        {navSections.map((section) => {
          const Icon = sectionIcons[section.id] ?? Home;
          const active = isSectionActive(section.href, section.subItems);
          const showSub =
            !collapsed &&
            active &&
            section.subItems &&
            section.subItems.length > 0;
          const shouldFill = active && fillableIcons.has(section.id);

          return (
            <div key={section.id} className="mb-0.5">
              <Link
                href={section.href}
                title={collapsed ? section.label : undefined}
                className={`h-[38px] flex items-center gap-3 transition-colors duration-150 ${
                  collapsed ? "justify-center px-0" : "px-5"
                } ${
                  active
                    ? "text-blue-600 font-semibold"
                    : "text-text-700 hover:bg-bg-hover font-normal"
                }`}
              >
                <Icon
                  className={`w-[18px] h-[18px] shrink-0 ${
                    active ? "text-blue-600" : "text-text-700"
                  }`}
                  strokeWidth={active ? 2 : 1.55}
                  fill={shouldFill ? "currentColor" : "none"}
                />
                {!collapsed && (
                  <span className="text-[13.5px] leading-5 truncate">
                    {section.label}
                  </span>
                )}
              </Link>

              {showSub && (
                <div className="pb-1">
                  {section.subItems!.map((sub) => {
                    const subActive =
                      pathname === sub.href ||
                      pathname.startsWith(sub.href + "/");
                    return (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className={`h-[32px] pl-[48px] pr-4 flex items-center gap-2.5 text-[12.5px] leading-[18px] transition-colors duration-150 ${
                          subActive
                            ? "text-blue-600 font-semibold"
                            : "text-text-700 hover:bg-bg-hover font-normal"
                        }`}
                      >
                        <span
                          className={`w-[5px] h-[5px] rounded-full shrink-0 ${
                            subActive
                              ? "bg-blue-600"
                              : "border border-text-500 bg-transparent"
                          }`}
                        />
                        <span className="truncate">{sub.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-border-200 p-2">
        <button
          type="button"
          onClick={onToggleCollapse}
          className={`w-full h-9 flex items-center gap-3 rounded hover:bg-bg-hover text-text-700 text-[13.5px] cursor-pointer ${
            collapsed ? "justify-center px-0" : "px-3.5"
          }`}
        >
          {collapsed ? (
            <ArrowRightFromLine className="w-[17px] h-[17px]" strokeWidth={1.6} />
          ) : (
            <>
              <ArrowLeftToLine className="w-[17px] h-[17px]" strokeWidth={1.6} />
              <span>Unlock</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
