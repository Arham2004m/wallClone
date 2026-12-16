"use client";

import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { KpiStrip } from "@/components/ui/KpiStrip";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";

const adProducts = [
  {
    id: "sponsored",
    label: "Sponsored Search",
    desc: "Promote individual items in search results and category pages on a cost-per-click basis.",
  },
  {
    id: "display",
    label: "Onsite Display",
    desc: "Reach high-intent shoppers with banner placements across high-traffic pages.",
  },
  {
    id: "brandshop",
    label: "Brand Shop",
    desc: "Build a curated storefront experience showcasing your brand story and top products.",
  },
  {
    id: "sem",
    label: "Search Engine Marketing",
    desc: `Capture external search engine traffic directly to your ${brand.marketplaceName} listings.`,
  },
];

export default function AdvertisingHomePage() {
  const { showToast } = useToast();
  const [activeProduct, setActiveProduct] = useState("display");

  const current = adProducts.find((p) => p.id === activeProduct) ?? adProducts[0];

  return (
    <AppShell>
      <PageHeader
        title="Advertising"
        subtitle="Shoppers are searching. Our data-driven ad platform can help them find you."
        actions={
          <Button
            variant="primary"
            size="lg"
            onClick={() => showToast("Create campaign wizard opened")}
          >
            Create a campaign
          </Button>
        }
      />

      {/* Light-blue hero */}
      <div className="bg-blue-50 border border-blue-200/70 rounded-xl p-8 mb-6 flex items-center justify-between gap-6">
        <div className="max-w-lg">
          <h2 className="text-[32px] leading-[40px] font-bold text-blue-600">
            Hooray! You have ad credit offers to claim
          </h2>
          <p className="mt-2.5 text-[14px] text-blue-600/80">
            Claim these offers to promote your products and reach more customers.
          </p>
          <div className="mt-5">
            <Button
              variant="outline"
              size="md"
              onClick={() => showToast("Viewing ad credit offers")}
            >
              See offers
            </Button>
          </div>
        </div>

        <div className="hidden md:flex items-center justify-center w-64 h-40">
          <svg viewBox="0 0 200 130" className="w-56 h-36" fill="none">
            <circle cx="100" cy="45" r="24" fill="#2E2F32" />
            <circle cx="100" cy="48" r="16" fill="#D4956A" />
            <path d="M68 122C68 96 82 82 100 82C118 82 132 96 132 122H68Z" fill="#FFC220" />
            <rect x="92" y="88" width="16" height="24" rx="2" fill="#FFFFFF" />
            <rect x="142" y="54" width="38" height="24" rx="3" fill="#2A8703" />
            <text x="161" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
              $
            </text>
          </svg>
        </div>
      </div>

      {/* Segmented progress tabs */}
      <div className="flex items-center gap-4 mb-5">
        <button
          type="button"
          onClick={() => setActiveProduct("sponsored")}
          aria-label="Previous ad product"
          className="p-1.5 rounded-full hover:bg-bg-hover text-text-700 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex-1 grid grid-cols-4 gap-4">
          {adProducts.map((p) => {
            const isActive = p.id === activeProduct;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveProduct(p.id)}
                className="text-left cursor-pointer"
              >
                <div
                  className={`h-1 rounded-full mb-2 ${
                    isActive ? "bg-blue-600" : "bg-border-200"
                  }`}
                />
                <div
                  className={`text-[13px] ${
                    isActive ? "font-bold text-text-900" : "text-text-500"
                  }`}
                >
                  {p.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Ads brand card */}
      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 mb-6 flex items-center justify-between">
        <div className="max-w-xl">
          <div className="text-[18px] font-bold text-text-900 mb-1">
            {brand.adsBrand} — <span className="text-blue-600">{current.label}</span>
          </div>
          <p className="text-[14px] text-text-500">{current.desc}</p>
        </div>
        <Button variant="primary" onClick={() => showToast(`Launching ${current.label}`)}>
          Get started
        </Button>
      </div>

      {/* [design] Campaign performance */}
      <h2 className="text-[18px] font-bold text-text-900 mb-3">
        Campaign performance
      </h2>
      <KpiStrip
        cells={[
          { label: "Ad spend (30d)", value: "$0.00" },
          { label: "Impressions", value: "0" },
          { label: "Clicks", value: "0" },
          { label: "ROAS", value: "0.00x" },
        ]}
      />
    </AppShell>
  );
}
