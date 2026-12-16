"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bell,
  ChevronDown,
  Grip,
  HelpCircle,
  Mail,
  Settings,
  User,
} from "lucide-react";
import { brand } from "@/config/brand";

interface TopBarProps {
  onOpenProfile: () => void;
  onOpenHelp: () => void;
}

const mockNotifications = [
  {
    id: "n1",
    title: "New order received",
    detail: "PO #129036437946291 requires shipping by Dec 29, 2025.",
    time: "12m ago",
    unread: true,
  },
  {
    id: "n2",
    title: "Pricing competitiveness alert",
    detail: "6 items are losing to external competition.",
    time: "2h ago",
    unread: true,
  },
  {
    id: "n3",
    title: "Statement ready",
    detail: "Your Dec 2025 payout statement is available.",
    time: "1d ago",
    unread: false,
  },
];

export function TopBar({ onOpenProfile, onOpenHelp }: TopBarProps) {
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 h-[54px] bg-white border-b border-border-200 z-40 px-5 flex items-center justify-between">
      <div className="flex items-center gap-3.5">
        <Link
          href="/home"
          aria-label="App switcher"
          className="text-text-500 hover:text-text-900 p-1 rounded hover:bg-bg-hover transition-colors"
        >
          <Grip className="w-[18px] h-[18px]" strokeWidth={2} />
        </Link>
        <Link
          href="/home"
          className="text-[18px] leading-6 font-bold text-blue-500 tracking-[-0.015em]"
        >
          {brand.productName}
        </Link>
      </div>

      <div className="flex items-center gap-3.5">
        <Link
          href="/orders/disputes"
          aria-label="Messages"
          className="p-1.5 rounded-full text-text-700 hover:bg-bg-hover transition-colors"
        >
          <Mail className="w-[19px] h-[19px]" strokeWidth={1.6} />
        </Link>

        <div className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((o) => !o)}
            aria-label="Notifications"
            className="relative p-1.5 rounded-full text-text-700 hover:bg-bg-hover transition-colors cursor-pointer"
          >
            <Bell className="w-[19px] h-[19px]" strokeWidth={1.6} />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center leading-none">
              35
            </span>
          </button>

          {notifOpen && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={() => setNotifOpen(false)}
              />
              <div className="absolute right-0 top-11 z-40 w-[340px] bg-white rounded-lg shadow-dropdown border border-border-200 overflow-hidden">
                <div className="px-4 py-3 border-b border-border-200 flex items-center justify-between">
                  <span className="text-[14px] font-bold text-text-900">
                    Notifications (35)
                  </span>
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    className="text-[12px] text-blue-500 hover:underline cursor-pointer"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="divide-y divide-border-200 max-h-80 overflow-y-auto">
                  {mockNotifications.map((n) => (
                    <div
                      key={n.id}
                      className={`px-4 py-3 hover:bg-bg-hover ${
                        n.unread ? "bg-blue-50/40" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-semibold text-text-900">
                          {n.title}
                        </span>
                        <span className="text-[11px] text-text-500 shrink-0">
                          {n.time}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[12px] text-text-500">
                        {n.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenHelp}
          aria-label="Help"
          className="p-1.5 rounded-full text-text-700 hover:bg-bg-hover transition-colors cursor-pointer"
        >
          <HelpCircle className="w-[19px] h-[19px]" strokeWidth={1.6} />
        </button>

        <Link
          href="/settings/account/personal-info"
          aria-label="Account settings"
          className="p-1.5 rounded-full text-text-700 hover:bg-bg-hover transition-colors"
        >
          <Settings className="w-[19px] h-[19px]" strokeWidth={1.6} />
        </Link>

        <button
          type="button"
          onClick={onOpenProfile}
          aria-label="Profile menu"
          className="flex items-center gap-1.5 pl-1 pr-1 py-1 rounded-full hover:bg-bg-hover transition-colors cursor-pointer"
        >
          <span className="w-[30px] h-[30px] rounded-full bg-border-200 text-text-700 flex items-center justify-center">
            <User className="w-4 h-4" strokeWidth={1.75} />
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-text-700" />
        </button>
      </div>
    </header>
  );
}
