"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Copy, Layers, Sparkles, Tag } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { ProductThumb } from "@/components/ui/ProductThumb";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";
import { catalogItems } from "@/data/catalog";

export default function GrowthSuccessHubPage() {
  const { showToast } = useToast();
  const [heroVisible, setHeroVisible] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (dx: number) => {
    trackRef.current?.scrollBy({ left: dx, behavior: "smooth" });
  };

  return (
    <AppShell>
      <PageHeader
        title="Growth with Success Hub"
        actions={
          <Button variant="link" onClick={() => showToast("Feedback modal opened")}>
            Give us feedback
          </Button>
        }
      />

      {heroVisible && (
        <div className="bg-gradient-to-r from-[#002D72] to-[#0046B8] text-white rounded-xl p-8 mb-7 flex items-center justify-between relative overflow-hidden">
          <div className="max-w-md z-10">
            <h2 className="text-[26px] leading-8 font-bold">
              Your business at its best
            </h2>
            <p className="mt-2 text-[14px] text-white/85">
              Get personalized suggestions that help you grow and succeed with{" "}
              {brand.marketplaceName}.
            </p>
            <div className="mt-4 flex items-center gap-5 text-[13px]">
              <button
                type="button"
                onClick={() => showToast("How Success Hub works")}
                className="underline hover:text-yellow-400 cursor-pointer"
              >
                How it works
              </button>
              <button
                type="button"
                onClick={() => setHeroVisible(false)}
                className="underline hover:text-yellow-400 cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <svg viewBox="0 0 180 100" className="w-44 h-24" fill="none">
              <rect x="20" y="25" width="90" height="52" rx="4" fill="#0071DC" />
              <path d="M110 40H142L154 56V77H110V40Z" fill="#E3E4E5" />
              <circle cx="44" cy="80" r="9" fill="#1C1D1F" />
              <circle cx="44" cy="80" r="4" fill="#FFFFFF" />
              <circle cx="132" cy="80" r="9" fill="#1C1D1F" />
              <circle cx="132" cy="80" r="4" fill="#FFFFFF" />
              <circle cx="65" cy="51" r="10" fill="#FFC220" />
            </svg>
          </div>
        </div>
      )}

      {/* Top items to optimize */}
      <div className="flex items-end justify-between mb-3">
        <div>
          <h2 className="text-[20px] font-bold text-text-900">
            Top items to optimize
          </h2>
          <p className="text-[13px] text-text-500">
            Using our pricing, inventory and content quality suggestions for these
            10 items could give your business a boost.
          </p>
        </div>
        <span className="text-[12px] text-text-500 shrink-0">
          Last updated at 3:23:01 PM PST
        </span>
      </div>

      <div className="relative mb-8">
        <button
          type="button"
          onClick={() => scrollTrack(-320)}
          aria-label="Scroll left"
          className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-border-300 shadow flex items-center justify-center hover:bg-bg-hover cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto no-scrollbar py-1"
        >
          {catalogItems.slice(0, 8).map((item, idx) => (
            <div
              key={item.sku}
              className="w-[300px] shrink-0 bg-white rounded-lg shadow-card border border-border-200/70 p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="text-[14px] font-bold text-text-900 line-clamp-2">
                      {item.name}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(item.itemId);
                        showToast("Copied");
                      }}
                      className="mt-1 inline-flex items-center gap-1 text-[12px] text-text-500 hover:text-blue-600 cursor-pointer"
                    >
                      <span>Item ID: {item.itemId}</span>
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>
                  <ProductThumb index={item.thumbIndex} favorite={item.favorite} size={48} />
                </div>

                <div className="space-y-1.5 text-[13px] border-t border-border-200 pt-2.5">
                  <div className="flex justify-between">
                    <span className="text-text-500">
                      {idx % 2 === 0 ? "Inventory" : "Pricing"}
                    </span>
                    <span className="font-semibold text-red-600">
                      {idx % 2 === 0 ? "Out of stock" : "Not competitive"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-500">Suggested</span>
                    <span className="font-semibold text-text-900">
                      {idx % 2 === 0 ? "Restock 20 units" : `$${item.suggestedPrice.toFixed(2)}`}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                {item.favorite ? (
                  <span className="px-2 py-0.5 rounded bg-yellow-50 text-yellow-700 text-[11px] font-semibold">
                    ★ Customer Favorites
                  </span>
                ) : (
                  <span />
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => showToast(`Opened optimization for ${item.sku}`)}
                >
                  Optimize
                </Button>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollTrack(320)}
          aria-label="Scroll right"
          className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-border-300 shadow flex items-center justify-center hover:bg-bg-hover cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* [design] Optimize your catalog with bulk actions */}
      <h2 className="text-[20px] font-bold text-text-900 mb-3">
        Optimize your catalog with bulk actions
      </h2>
      <div className="bg-white rounded-lg shadow-card border border-border-200/70 divide-y divide-border-200">
        {[
          {
            icon: <Tag className="w-5 h-5 text-blue-600" />,
            title: "Update uncompetitive prices",
            chip: "6 items",
          },
          {
            icon: <Sparkles className="w-5 h-5 text-blue-600" />,
            title: "Improve low-scoring content attributes",
            chip: "15 items",
          },
          {
            icon: <Layers className="w-5 h-5 text-blue-600" />,
            title: `Send out-of-stock items to ${brand.fulfillmentShort}`,
            chip: "9 items",
          },
        ].map((row) => (
          <div
            key={row.title}
            className="px-6 py-4 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                {row.icon}
              </div>
              <div>
                <div className="text-[15px] font-bold text-text-900">
                  {row.title}
                </div>
                <span className="inline-block mt-0.5 px-2 py-0.5 rounded bg-blue-50 text-blue-600 text-[11px] font-semibold">
                  {row.chip}
                </span>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => showToast(`Started: ${row.title}`)}
            >
              Start
            </Button>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
