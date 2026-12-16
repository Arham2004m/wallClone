"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Ban,
  BookOpen,
  ChevronDown,
  Flag,
  Headphones,
  Sparkles,
  X,
} from "lucide-react";
import { brand } from "@/config/brand";

export type ActiveSlidePanel = "profile" | "help" | "quickLearn" | null;

interface SlideOverPanelsProps {
  activePanel: ActiveSlidePanel;
  onClose: () => void;
}

const quickLearnCards = [
  {
    title: "Optimize your listings for higher conversion",
    duration: "3 min read",
    summary: "Improve title clarity, add rich media, and keep pricing competitive.",
  },
  {
    title: `Getting started with ${brand.fulfillmentShort}`,
    duration: "4 min read",
    summary: "Learn how to create your first shipping plan and send inventory.",
  },
  {
    title: "Managing unshipped orders & on-time delivery",
    duration: "2 min read",
    summary: "Keep your account rating healthy by confirming shipments before the ship-by date.",
  },
];

export function SlideOverPanels({ activePanel, onClose }: SlideOverPanelsProps) {
  const [marketsOpen, setMarketsOpen] = useState(false);

  if (!activePanel) return null;

  return (
    <>
      <div className="fixed inset-0 top-14 bg-black/20 z-40" onClick={onClose} />
      <aside className="fixed top-14 bottom-0 right-0 w-[380px] bg-white border-l border-border-200 shadow-dropdown z-50 flex flex-col animate-in slide-in-from-right duration-200">
        {activePanel === "profile" && (
          <>
            <div className="px-6 py-5 border-b border-border-200 flex items-center justify-between">
              <h2 className="text-[18px] font-bold text-text-900">
                Hi, {brand.sellerName}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close panel"
                className="p-1 rounded-full hover:bg-bg-hover text-text-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 flex-1 overflow-y-auto">
              <div>
                <div className="text-[13px] font-bold text-text-900 mb-2">
                  Markets
                </div>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setMarketsOpen((o) => !o)}
                    className="w-full h-11 px-3.5 bg-white border border-border-300 rounded flex items-center justify-between text-[14px] text-text-900 cursor-pointer hover:border-text-500"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-[16px]" aria-hidden="true">🇺🇸</span>
                      <span>United States</span>
                    </span>
                    <ChevronDown className="w-4 h-4 text-text-700" />
                  </button>

                  {marketsOpen && (
                    <div className="mt-1 bg-white border border-border-200 rounded shadow-dropdown divide-y divide-border-200">
                      <button
                        type="button"
                        onClick={() => setMarketsOpen(false)}
                        className="w-full px-4 py-3 flex items-center gap-2.5 text-[14px] font-bold text-text-900 hover:bg-bg-hover cursor-pointer text-left"
                      >
                        <span>🇺🇸</span>
                        <span>United States</span>
                      </button>
                      {[
                        { flag: "🇨🇦", label: "Add Canada" },
                        { flag: "🇲🇽", label: "Add Mexico" },
                        { flag: "🇨🇱", label: "Add Chile" },
                      ].map((m) => (
                        <div
                          key={m.label}
                          className="w-full px-4 py-3 flex items-center justify-between text-[14px] text-text-400 bg-bg-page/40 cursor-not-allowed"
                        >
                          <span className="flex items-center gap-2.5">
                            <span>{m.flag}</span>
                            <span>{m.label}</span>
                          </span>
                          <Ban className="w-4 h-4 text-red-600/70" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="border-t border-border-200 pt-4 space-y-1">
                <Link
                  href="/settings/account/personal-info"
                  onClick={onClose}
                  className="block py-2.5 px-2 rounded text-[14px] text-text-900 hover:bg-bg-hover font-medium"
                >
                  Account settings
                </Link>
                <Link
                  href="/login"
                  onClick={onClose}
                  className="block py-2.5 px-2 rounded text-[14px] text-text-900 hover:bg-bg-hover font-medium"
                >
                  Switch account
                </Link>
                <Link
                  href="/login"
                  onClick={onClose}
                  className="block py-2.5 px-2 rounded text-[14px] text-text-900 hover:bg-bg-hover font-medium"
                >
                  Log out
                </Link>
              </div>
            </div>
          </>
        )}

        {activePanel === "help" && (
          <>
            <div className="px-6 py-5 border-b border-border-200 flex items-center justify-between">
              <h2 className="text-[18px] font-bold text-text-900">Help</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close help"
                className="p-1 rounded-full hover:bg-bg-hover text-text-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="divide-y divide-border-200 flex-1 overflow-y-auto">
              <button
                type="button"
                onClick={onClose}
                className="w-full px-6 py-5 flex items-start gap-3.5 hover:bg-bg-hover text-left cursor-pointer"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-600 via-purple-500 to-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-bold text-text-900">
                      {brand.assistantName}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-600 text-[11px] font-semibold">
                      New
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] leading-5 text-text-500">
                    Smart Assistant is now {brand.assistantName}, your instant AI-powered guide when you need it.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full px-6 py-5 flex items-start gap-3.5 hover:bg-bg-hover text-left cursor-pointer"
              >
                <Headphones className="w-5 h-5 text-text-700 shrink-0 mt-0.5" strokeWidth={1.75} />
                <div>
                  <div className="text-[14px] font-bold text-text-900">
                    Contact support
                  </div>
                  <p className="mt-1 text-[13px] leading-5 text-text-500">
                    Get Help from our Support team.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full px-6 py-5 flex items-start gap-3.5 hover:bg-bg-hover text-left cursor-pointer"
              >
                <Flag className="w-5 h-5 text-text-700 shrink-0 mt-0.5" strokeWidth={1.75} />
                <div>
                  <div className="text-[14px] font-bold text-text-900">
                    Your cases
                  </div>
                  <p className="mt-1 text-[13px] leading-5 text-text-500">
                    Review and take action on open cases.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full px-6 py-5 flex items-start gap-3.5 hover:bg-bg-hover text-left cursor-pointer"
              >
                <BookOpen className="w-5 h-5 text-text-700 shrink-0 mt-0.5" strokeWidth={1.75} />
                <div>
                  <div className="text-[14px] font-bold text-text-900">
                    Seller Guides
                  </div>
                  <p className="mt-1 text-[13px] leading-5 text-text-500">
                    Access helpful guides for {brand.productName}.
                  </p>
                </div>
              </button>
            </div>
          </>
        )}

        {activePanel === "quickLearn" && (
          <>
            <div className="px-6 py-5 border-b border-border-200 flex items-center justify-between">
              <h2 className="text-[18px] font-bold text-text-900">
                Quick Learn
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Quick Learn"
                className="p-1 rounded-full hover:bg-bg-hover text-text-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-3 flex-1 overflow-y-auto">
              {quickLearnCards.map((c) => (
                <div
                  key={c.title}
                  className="p-4 rounded-lg border border-border-200 hover:border-blue-600/50 transition-colors"
                >
                  <div className="text-[11px] font-semibold text-blue-600 uppercase">
                    {c.duration}
                  </div>
                  <div className="mt-1 text-[14px] font-bold text-text-900">
                    {c.title}
                  </div>
                  <p className="mt-1 text-[13px] text-text-500">{c.summary}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </aside>
    </>
  );
}
