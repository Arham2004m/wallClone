"use client";

import React, { useState } from "react";
import { Bookmark, Trophy, Wrench } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { ProductThumb } from "@/components/ui/ProductThumb";
import { useToast } from "@/components/ui/Toast";
import { catalogItems } from "@/data/catalog";

export default function AssortmentGrowthPage() {
  const { showToast } = useToast();
  const [tab, setTab] = useState("similar");

  return (
    <AppShell>
      <PageHeader title="Assortment Growth" />

      {/* Trophy banner */}
      <div className="bg-blue-50 border border-blue-200/70 rounded-lg px-6 py-4 mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-yellow-700 shrink-0">
            <Trophy className="w-5 h-5 text-yellow-400 fill-yellow-400" />
          </div>
          <div className="text-[14px] font-semibold text-text-900">
            Get rewarded for listing new and/or optimizing existing Customer Favorite items
          </div>
        </div>
        <button
          type="button"
          onClick={() => showToast("Viewing incentive eligibility")}
          className="text-[13px] text-blue-500 underline shrink-0 cursor-pointer"
        >
          Review incentive eligibility
        </button>
      </div>

      {/* Optimization recommendations */}
      <h2 className="text-[18px] font-bold text-text-900 mb-3">
        Optimization recommendations for your catalog
      </h2>
      <div className="grid grid-cols-2 gap-5 mb-7">
        <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 flex items-center justify-between">
          <div>
            <div className="text-[15px] font-bold text-text-900">
              Add Customer Favorites to {brandLabel()}
            </div>
            <p className="text-[13px] text-text-500 mt-1">
              2 high-demand items are eligible for referral fee discounts.
            </p>
            <div className="mt-4">
              <Button variant="outline" size="sm" onClick={() => showToast("Showing 2 recommendations")}>
                See recommendations (2)
              </Button>
            </div>
          </div>
          <div className="flex -space-x-2">
            <ProductThumb index={0} favorite size={44} />
            <ProductThumb index={1} favorite size={44} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 flex items-center justify-between">
          <div>
            <div className="text-[15px] font-bold text-text-900">
              Optimize existing listings
            </div>
            <p className="text-[13px] text-text-500 mt-1">
              Improve content &amp; pricing on 15 items to unlock higher visibility.
            </p>
            <div className="mt-4">
              <Button variant="outline" size="sm" onClick={() => showToast("Optimizing 15 items")}>
                Optimize items (15)
              </Button>
            </div>
          </div>
          <div className="flex -space-x-2">
            <ProductThumb index={2} size={44} />
            <ProductThumb index={3} size={44} />
          </div>
        </div>
      </div>

      {/* Curated Customer Favorites */}
      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 mb-7">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[18px] font-bold text-text-900">
            Curated Customer Favorites
          </h2>
          <Button variant="link" onClick={() => showToast("Viewing all recommendations")}>
            View recommendations
          </Button>
        </div>

        <Tabs
          items={[
            { id: "similar", label: "Similar to your items", count: 1000 },
            { id: "saved", label: "Saved by you", count: 0 },
          ]}
          activeId={tab}
          onChange={setTab}
          className="mb-4"
        />

        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-border-200 font-bold text-text-900">
            <tr>
              <th className="py-2.5">Item name</th>
              <th className="py-2.5">Product category</th>
              <th className="py-2.5">Search keywords</th>
              <th className="py-2.5">No. of offers</th>
              <th className="py-2.5">Buy box price</th>
              <th className="py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-200">
            {catalogItems.slice(0, 5).map((item) => (
              <tr key={item.sku}>
                <td className="py-3 font-medium text-text-900 max-w-[260px]">
                  {item.name}
                </td>
                <td className="py-3">{item.productType}</td>
                <td className="py-3 text-text-500">grocery, pantry, snack</td>
                <td className="py-3">4</td>
                <td className="py-3 font-semibold">${item.buyBoxPrice.toFixed(2)}</td>
                <td className="py-3 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => showToast("Saved item")}
                      className="p-1.5 rounded hover:bg-bg-hover cursor-pointer"
                    >
                      <Bookmark className="w-4 h-4 text-text-700" />
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast("Optimize item")}
                      className="p-1.5 rounded hover:bg-bg-hover cursor-pointer"
                    >
                      <Wrench className="w-4 h-4 text-text-700" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Expansion opportunities */}
      <h2 className="text-[18px] font-bold text-text-900 mb-3">
        Expansion opportunities based on what&apos;s trending
      </h2>
      <div className="grid grid-cols-3 gap-4">
        {[
          { cat: "Organic Tea & Infusions", growth: "+34% YoY search volume" },
          { cat: "High-Protein Snacks", growth: "+28% YoY search volume" },
          { cat: "Eco-Friendly Household", growth: "+22% YoY search volume" },
        ].map((c) => (
          <div key={c.cat} className="bg-white rounded-lg shadow-card border border-border-200/70 p-5">
            <div className="text-[15px] font-bold text-text-900">{c.cat}</div>
            <div className="text-[13px] text-green-600 font-semibold mt-1">{c.growth}</div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}

function brandLabel() {
  return "your catalog";
}
