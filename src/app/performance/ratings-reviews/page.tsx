"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Bookmark, ChevronDown, Search, SlidersHorizontal, Star } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { StarRating } from "@/components/ui/StarRating";
import { ProductThumb } from "@/components/ui/ProductThumb";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";
import { ItemReview } from "@/data/analytics_growth";
import { getItemReviews } from "@/lib/api";

export default function RatingsReviewsPage() {
  const { showToast } = useToast();
  const [reviews, setReviews] = useState<ItemReview[] | null>(null);
  const [topTab, setTopTab] = useState("item");
  const [sentimentTab, setSentimentTab] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    getItemReviews().then(setReviews);
  }, []);

  const filtered = useMemo(() => {
    if (!reviews) return [];
    let list = reviews;
    if (sentimentTab === "positive") list = list.filter((r) => r.sentiment === "Positive");
    if (sentimentTab === "negative") list = list.filter((r) => r.sentiment === "Negative");
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (r) =>
          r.itemName.toLowerCase().includes(q) ||
          r.reviewText.toLowerCase().includes(q)
      );
    }
    return list;
  }, [reviews, sentimentTab, search]);

  return (
    <AppShell>
      <PageHeader
        title="Ratings and Reviews"
        subtitle="Track customer sentiment and review topics across your catalog."
      />

      <Tabs
        items={[
          { id: "item", label: "Item reviews", count: 21 },
          { id: "brand", label: `${brand.marketplaceName} reviews`, count: 5 },
        ]}
        activeId={topTab}
        onChange={setTopTab}
        className="mb-5"
      />

      {/* Positive & Negative topics */}
      <div className="grid grid-cols-2 gap-5 mb-6">
        <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-bold text-text-900">Positive topics</h3>
            <button
              type="button"
              className="inline-flex items-center gap-1 text-[12px] text-text-700 underline cursor-pointer"
            >
              Last 12 months <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <StarRating rating={5} count={1} />
              <div className="mt-1 text-[13px] font-medium text-text-900">
                Health Benefits in Item
              </div>
            </div>
            <div>
              <StarRating rating={5} count={1} />
              <div className="mt-1 text-[13px] font-medium text-text-900">
                Pleasant Item Fragrance
              </div>
            </div>
          </div>
          <p className="text-[11px] text-text-500">
            Topics are powered by AI based on your reviews. Check for accuracy as AI can make mistakes.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-bold text-text-900">Negative topics</h3>
            <button
              type="button"
              className="inline-flex items-center gap-1 text-[12px] text-text-700 underline cursor-pointer"
            >
              Last 12 months <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div>
              <StarRating rating={2} count={2} />
              <div className="mt-1 text-[13px] font-medium text-text-900">
                Item Not as Described
              </div>
            </div>
            <div>
              <StarRating rating={2} count={2} />
              <div className="mt-1 text-[13px] font-medium text-text-900">
                Item Size/Comfort Concerns
              </div>
            </div>
            <div>
              <StarRating rating={2} count={2} />
              <div className="mt-1 text-[13px] font-medium text-text-900">
                Late Arrival
              </div>
            </div>
          </div>
          <p className="text-[11px] text-text-500">
            Topics are powered by AI based on your reviews. Check for accuracy as AI can make mistakes.
          </p>
        </div>
      </div>

      {/* Recent item reviews */}
      <h2 className="text-[20px] font-bold text-text-900 mb-3">
        Recent item reviews
      </h2>

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 space-y-4">
        <Tabs
          items={[
            { id: "all", label: "All" },
            { id: "positive", label: "Positive", count: 4 },
            { id: "negative", label: "Negative", count: 7 },
          ]}
          activeId={sentimentTab}
          onChange={setSentimentTab}
        />

        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="flex-1 min-w-[260px] h-10 border border-text-400 rounded px-3 flex items-center gap-2 bg-white">
            <Search className="w-4 h-4 text-text-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search item name, item ID, and keywords"
              className="w-full text-[13px] focus:outline-none"
            />
          </div>
          {[
            { label: "Bookmarked", icon: <Bookmark className="w-4 h-4" /> },
            { label: "Topics", icon: null },
            { label: "Customer Favorites", icon: <Star className="w-4 h-4" /> },
            { label: "Filters", icon: <SlidersHorizontal className="w-4 h-4" /> },
          ].map((btn) => (
            <button
              key={btn.label}
              type="button"
              onClick={() => showToast(`Toggled ${btn.label}`)}
              className="h-10 px-4 border border-border-300 rounded-md inline-flex items-center gap-2 text-[13px] font-medium text-text-900 hover:bg-bg-hover cursor-pointer"
            >
              {btn.icon}
              <span>{btn.label}</span>
            </button>
          ))}
        </div>

        {reviews === null ? (
          <TableSkeleton rows={5} />
        ) : (
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-border-200 font-bold text-text-900">
              <tr>
                <th className="py-3 w-10"></th>
                <th className="py-3 px-3">Item</th>
                <th className="py-3 px-3">Item review</th>
                <th className="py-3 px-3">Rating</th>
                <th className="py-3 px-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-200">
              {filtered.map((rev, idx) => (
                <tr key={rev.id} className="hover:bg-bg-hover/50">
                  <td className="py-3.5 px-2">
                    <Bookmark
                      className={`w-4 h-4 cursor-pointer ${
                        rev.bookmarked ? "fill-blue-600 text-blue-600" : "text-text-400"
                      }`}
                    />
                  </td>
                  <td className="py-3.5 px-3">
                    <div className="flex items-center gap-3 max-w-[260px]">
                      <ProductThumb index={idx} favorite={rev.favorite} size={36} />
                      <span className="truncate font-medium text-text-900">
                        {rev.itemName}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-3">
                    <button
                      type="button"
                      onClick={() => showToast(`Viewing review for ${rev.sku}`)}
                      className="text-text-900 underline hover:text-blue-600 text-left cursor-pointer"
                    >
                      {rev.reviewText}
                    </button>
                  </td>
                  <td className="py-3.5 px-3">
                    <StarRating rating={rev.rating} />
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap text-text-500">
                    {rev.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AppShell>
  );
}
