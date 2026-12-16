"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Search, Star } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Banner } from "@/components/ui/Banner";
import { Button } from "@/components/ui/Button";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";
import { AppListing } from "@/data/analytics_growth";
import { getAppListings } from "@/lib/api";

export default function AppListingsPage() {
  const { showToast } = useToast();
  const [apps, setApps] = useState<AppListing[] | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    getAppListings().then(setApps);
  }, []);

  const filtered = useMemo(() => {
    if (!apps) return [];
    let list = apps;
    if (category !== "all") list = list.filter((a) => a.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q)
      );
    }
    return list;
  }, [apps, search, category]);

  return (
    <AppShell>
      <PageHeader
        title="App Listings"
        subtitle="Grow your business with full-service and specialty e-commerce integration solutions."
      />

      <Banner variant="notice" className="mb-5">
        Currently available only for the US market. Stay tuned for more updates, app listings and expansion to new markets.
      </Banner>

      <div className="flex items-center gap-3 mb-6">
        <div className="flex-1 h-10 bg-white border border-border-300 rounded-full px-4 flex items-center gap-2">
          <Search className="w-4 h-4 text-text-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search apps"
            className="w-full text-[13px] focus:outline-none"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-10 px-4 bg-white border border-border-300 rounded-full text-[13px] font-medium text-text-900 cursor-pointer"
        >
          <option value="all">Select an app category</option>
          <option value="Shipping & Fulfillment">Shipping &amp; Fulfillment</option>
          <option value="Pricing & Repricing">Pricing &amp; Repricing</option>
          <option value="Inventory Management">Inventory Management</option>
          <option value="Accounting & Tax">Accounting &amp; Tax</option>
        </select>
      </div>

      <h2 className="text-[18px] font-bold text-text-900 mb-4">
        Popular with {brand.marketplaceName} sellers
      </h2>

      {apps === null ? (
        <TableSkeleton rows={3} />
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {filtered.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 flex items-start gap-4"
            >
              <div
                className="w-16 h-16 rounded-lg text-white font-bold text-[18px] flex items-center justify-center shrink-0"
                style={{ backgroundColor: app.color }}
              >
                {app.initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[15px] font-bold text-text-900">{app.name}</div>
                <div className="mt-0.5 flex items-center gap-1 text-[12px] text-text-700">
                  <span className="font-semibold">{app.rating.toFixed(1)}</span>
                  <Star className="w-3.5 h-3.5 fill-blue-500 text-blue-500" />
                  <span className="text-text-500">({app.reviewCount})</span>
                </div>
                <p className="mt-1.5 text-[13px] text-text-500 line-clamp-2">
                  {app.description}
                </p>
                <div className="mt-3 flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => showToast(`Connecting ${app.name}...`)}
                  >
                    Connect
                  </Button>
                  <button
                    type="button"
                    onClick={() => showToast(`Viewing ${app.name} details`)}
                    className="text-[13px] text-text-700 underline hover:text-blue-600 cursor-pointer"
                  >
                    Learn more
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </AppShell>
  );
}
