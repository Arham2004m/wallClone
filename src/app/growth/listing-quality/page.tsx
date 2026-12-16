"use client";

import React from "react";
import { Info } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Banner } from "@/components/ui/Banner";
import { DonutGauge } from "@/components/ui/DonutGauge";
import { StatusPill } from "@/components/ui/StatusPill";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { catalogItems } from "@/data/catalog";

const breakdown = [
  { category: "Published and in stock", score: "21.43%", perf: "Poor" },
  { category: "Shipping", score: "30.00%", perf: "Poor" },
  { category: "Ratings & Reviews", score: "79.03%", perf: "Good" },
  { category: "Content quality", score: "91.17%", perf: "Excellent" },
  { category: "Price competitiveness", score: "93.86%", perf: "Excellent" },
];

export default function ListingQualityPage() {
  const { showToast } = useToast();

  return (
    <AppShell>
      <div className="space-y-4 mb-5">
        <Banner variant="info" dismissKey="lq-info">
          Please note that newly published offers may take <strong>up to a week</strong> to reflect within the Listing Quality dashboard.
        </Banner>
        <Banner variant="warning" dismissKey="lq-warn">
          The overall quality of listings across your catalog is currently &apos;Poor&apos;.{" "}
          <button
            type="button"
            onClick={() => showToast("Listing quality guide")}
            className="underline text-blue-600 cursor-pointer"
          >
            Learn more
          </button>{" "}
          about how you can improve the health of your listings.
        </Banner>
      </div>

      <div className="grid grid-cols-12 gap-5 mb-5">
        {/* Listing quality gauge card */}
        <div className="col-span-7 bg-white rounded-lg shadow-card border border-border-200/70 p-6">
          <div className="flex items-center gap-1.5 mb-4">
            <h2 className="text-[18px] font-bold text-text-900">Listing quality</h2>
            <Info className="w-4 h-4 text-text-400" />
          </div>

          <div className="grid grid-cols-12 gap-5 items-center">
            <div className="col-span-5 flex flex-col items-center border-r border-border-200 pr-4">
              <DonutGauge percent={46} />
              <div className="mt-3 text-[13px] text-text-900 flex items-center gap-1.5">
                <span>Your listing quality is</span>
                <StatusPill variant="outOfStock" label="Poor" />
              </div>
              <p className="mt-2 text-[12px] text-text-500 text-center">
                Learn more about how you can improve listing quality.
              </p>
            </div>

            <div className="col-span-7">
              <div className="text-[14px] font-bold text-text-900 mb-2">
                Listing score breakdown
              </div>
              <table className="w-full text-left text-[12px]">
                <thead className="text-text-500 border-b border-border-200">
                  <tr>
                    <th className="py-1.5">Category</th>
                    <th className="py-1.5">Score</th>
                    <th className="py-1.5">Performance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-200">
                  {breakdown.map((b) => (
                    <tr key={b.category}>
                      <td className="py-2 text-text-700">{b.category}</td>
                      <td className="py-2 font-semibold">{b.score}</td>
                      <td className="py-2">{b.perf}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Items performance card */}
        <div className="col-span-5 bg-white rounded-lg shadow-card border border-border-200/70 p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-[18px] font-bold text-text-900">
              Items performance
            </h2>
            <p className="text-[12px] text-text-500 mt-1 mb-5">
              See how your items are ranked and unlock growth opportunities.
            </p>

            <div className="grid grid-cols-4 gap-3">
              <div>
                <div className="text-[12px] font-semibold text-text-700">Total items</div>
                <div className="text-[22px] font-bold text-text-900 mt-2">20</div>
              </div>
              <div className="border-l-2 border-red-600 pl-2.5">
                <div className="text-[12px] font-semibold text-text-700">Poor</div>
                <div className="text-[22px] font-bold text-text-900 mt-2">15</div>
                <div className="text-[11px] font-bold text-green-600 mt-2">$69.44</div>
                <div className="text-[10px] text-text-500">Last 30-day GMV</div>
              </div>
              <div className="border-l-2 border-yellow-400 pl-2.5">
                <div className="text-[12px] font-semibold text-text-700">Good</div>
                <div className="text-[22px] font-bold text-text-900 mt-2">2</div>
                <div className="text-[11px] font-bold text-green-600 mt-2">$12.47</div>
                <div className="text-[10px] text-text-500">Last 30-day GMV</div>
              </div>
              <div className="border-l-2 border-green-600 pl-2.5">
                <div className="text-[12px] font-semibold text-text-700">Excellent</div>
                <div className="text-[22px] font-bold text-text-900 mt-2">3</div>
                <div className="text-[11px] font-bold text-green-600 mt-2">$105.75</div>
                <div className="text-[10px] text-text-500">Last 30-day GMV</div>
              </div>
            </div>
          </div>

          <div className="text-center pt-4 border-t border-border-200 mt-4">
            <button
              type="button"
              onClick={() => showToast("Showing item insights")}
              className="text-[13px] font-semibold text-text-900 underline cursor-pointer"
            >
              Get more insights
            </button>
          </div>
        </div>
      </div>

      {/* Bulk content improvements row */}
      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-[16px] font-bold text-text-900">
            Make bulk content improvements in less time with spreadsheet edits
          </h3>
          <p className="text-[13px] text-text-500 mt-0.5">
            Simply use our filters to populate your spreadsheet, make the appropriate edits, then upload the updated spreadsheet.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => showToast("Upload spreadsheet modal opened")}
        >
          Upload spreadsheet
        </Button>
      </div>

      {/* [design] Items table */}
      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6">
        <h3 className="text-[16px] font-bold text-text-900 mb-3">
          Catalog listing quality
        </h3>
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-border-200 font-bold text-text-900">
            <tr>
              <th className="py-2.5">Item name</th>
              <th className="py-2.5">SKU</th>
              <th className="py-2.5">Quality score</th>
              <th className="py-2.5">Tier</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-200">
            {catalogItems.slice(0, 6).map((item) => (
              <tr key={item.sku}>
                <td className="py-3 font-medium">{item.name}</td>
                <td className="py-3">{item.sku}</td>
                <td className="py-3 font-semibold">{item.listingQuality}%</td>
                <td className="py-3">
                  <StatusPill
                    variant={
                      item.listingQuality >= 80
                        ? "published"
                        : item.listingQuality >= 60
                          ? "unpublished"
                          : "outOfStock"
                    }
                    label={
                      item.listingQuality >= 80
                        ? "Excellent"
                        : item.listingQuality >= 60
                          ? "Good"
                          : "Poor"
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
