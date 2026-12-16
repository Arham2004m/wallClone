"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Award, TrendingUp } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Banner } from "@/components/ui/Banner";
import { Tabs } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { useToast } from "@/components/ui/Toast";

export default function ProSellerPage() {
  const { showToast } = useToast();
  const [tab, setTab] = useState("overview");

  return (
    <AppShell>
      <PageHeader title="Pro Seller" />

      <Banner
        variant="tip"
        title="There are items that don't match external prices"
        dismissKey="pro-seller-tip"
        className="mb-5"
        action={
          <Link href="/pricing" className="text-blue-500 underline text-[13px] font-semibold">
            Match prices
          </Link>
        }
      >
        Keep your price competitive for several items.
      </Banner>

      <Tabs
        items={[
          { id: "overview", label: "Overview" },
          { id: "listings", label: "Pro Listings" },
        ]}
        activeId={tab}
        onChange={setTab}
        className="mb-5"
      />

      <div className="grid grid-cols-12 gap-5 mb-6">
        <div className="col-span-7 bg-white rounded-lg shadow-card border border-border-200/70 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[16px] font-bold text-text-900">
              Your current tier
            </h2>
            <button
              type="button"
              onClick={() => showToast("Pro Seller criteria")}
              className="text-[13px] text-blue-500 underline cursor-pointer"
            >
              Learn more
            </button>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col items-center text-center px-3">
              <div className="w-14 h-14 rounded-full bg-bg-hover flex items-center justify-center text-text-500">
                <Award className="w-8 h-8" />
              </div>
              <div className="mt-2 text-[14px] font-bold text-text-900">Seller</div>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-[13px]">
              <div>
                <div className="text-text-500">Badged on:</div>
                <div className="font-semibold text-text-900">-</div>
              </div>
              <div>
                <div className="text-text-500">Next badge cycle:</div>
                <div className="font-semibold text-text-900">January 5, 2026</div>
              </div>
              <div>
                <div className="text-text-500">Orders in 90 days:</div>
                <div className="font-semibold text-text-900">504</div>
              </div>
              <div>
                <div className="text-text-500">Active for:</div>
                <div className="font-semibold text-text-900">136 days</div>
              </div>
            </div>

            <div className="text-center border-l border-border-200 pl-5">
              <TrendingUp className="w-5 h-5 text-blue-600 mx-auto mb-1" />
              <div className="text-[15px] font-bold text-text-900">
                4/6 criteria met towards the next tier
              </div>
              <p className="text-[12px] text-text-500 mt-1">
                You&apos;re on your way to the next tier!
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => showToast("Viewing Pro Seller metrics")}
              >
                View metrics
              </Button>
            </div>
          </div>
        </div>

        <div className="col-span-5 bg-white rounded-lg shadow-card border border-border-200/70 p-6">
          <h2 className="text-[16px] font-bold text-text-900 mb-5">
            Next tiers
          </h2>
          <div className="grid grid-cols-3 gap-4 text-center pt-3">
            {[
              { name: "Rising Seller", color: "text-[#B87333] bg-[#FDF3EA]" },
              { name: "Advanced Seller", color: "text-[#74767C] bg-[#F2F2F2]" },
              { name: "Pro Seller", color: "text-[#B78103] bg-[#FFF5D9]" },
            ].map((t) => (
              <div key={t.name} className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${t.color}`}
                >
                  <Award className="w-6 h-6" />
                </div>
                <span className="mt-2.5 text-[13px] font-bold text-text-900">
                  {t.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* [design] Criteria checklist */}
      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6">
        <h3 className="text-[16px] font-bold text-text-900 mb-3">
          Criteria checklist
        </h3>
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-border-200 font-bold text-text-900">
            <tr>
              <th className="py-2.5">Criterion</th>
              <th className="py-2.5">Target</th>
              <th className="py-2.5">Your value</th>
              <th className="py-2.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-200">
            {[
              { name: "On-time delivery rate", target: "≥ 95%", val: "97.8%", ok: true },
              { name: "Valid tracking rate", target: "≥ 99%", val: "99.2%", ok: true },
              { name: "Cancellation rate", target: "≤ 2.0%", val: "0.8%", ok: true },
              { name: "Listing quality score", target: "≥ 70%", val: "46%", ok: false },
            ].map((c) => (
              <tr key={c.name}>
                <td className="py-3 font-medium">{c.name}</td>
                <td className="py-3">{c.target}</td>
                <td className="py-3">{c.val}</td>
                <td className="py-3">
                  <StatusPill
                    variant={c.ok ? "published" : "outOfStock"}
                    label={c.ok ? "Met" : "Needs work"}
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
