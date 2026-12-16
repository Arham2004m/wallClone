"use client";

import React from "react";
import { Star } from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusPill } from "@/components/ui/StatusPill";
import { brand } from "@/config/brand";

const metrics = [
  {
    name: "On-time delivery",
    value: "97.8%",
    target: "Target: ≥ 95%",
    status: "Meets",
    series: [{ v: 95 }, { v: 96 }, { v: 97 }, { v: 98 }, { v: 97.8 }],
  },
  {
    name: "Valid tracking rate",
    value: "99.2%",
    target: "Target: ≥ 99%",
    status: "Meets",
    series: [{ v: 98 }, { v: 99 }, { v: 99.1 }, { v: 99.4 }, { v: 99.2 }],
  },
  {
    name: "Cancellation rate",
    value: "0.8%",
    target: "Target: ≤ 2%",
    status: "Meets",
    series: [{ v: 1.2 }, { v: 1.0 }, { v: 0.9 }, { v: 0.8 }, { v: 0.8 }],
  },
  {
    name: "Return rate",
    value: "4.6%",
    target: "Target: ≤ 5%",
    status: "At risk",
    series: [{ v: 3.8 }, { v: 4.1 }, { v: 4.3 }, { v: 4.5 }, { v: 4.6 }],
  },
  {
    name: "Seller response rate",
    value: "98.5%",
    target: "Target: ≥ 95%",
    status: "Meets",
    series: [{ v: 97 }, { v: 98 }, { v: 98 }, { v: 99 }, { v: 98.5 }],
  },
];

export default function PerformancePage() {
  return (
    <AppShell>
      <PageHeader
        title="Performance"
        subtitle="Monitor your seller health metrics and compliance standards."
      />

      {/* Account rating hero */}
      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 mb-5 flex items-center justify-between">
        <div>
          <div className="text-[13px] font-semibold text-text-500">
            Account rating
          </div>
          <div className="mt-1 flex items-center gap-2.5">
            <span className="text-[36px] font-bold text-text-900">
              {brand.accountRating.toFixed(2)}
            </span>
            <Star className="w-7 h-7 fill-yellow-400 text-yellow-400" />
          </div>
          <p className="mt-1 text-[13px] text-text-500">
            Based on customer reviews, shipping speed, and order defect rates over the last 90 days.
          </p>
        </div>
        <StatusPill variant="success" label="Good standing" />
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {metrics.map((m) => (
          <div
            key={m.name}
            className="bg-white rounded-lg shadow-card border border-border-200/70 p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-bold text-text-900">{m.name}</span>
              <StatusPill
                variant={m.status === "Meets" ? "published" : "warning"}
                label={m.status}
              />
            </div>
            <div className="mt-2 flex items-end justify-between">
              <div>
                <div className="text-[26px] font-bold text-text-900">{m.value}</div>
                <div className="text-[12px] text-text-500">{m.target}</div>
              </div>
              <div className="w-24 h-12">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={m.series}>
                    <Line
                      type="monotone"
                      dataKey="v"
                      stroke={m.status === "Meets" ? "#2A8703" : "#995213"}
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Policy violations */}
      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6">
        <h3 className="text-[16px] font-bold text-text-900 mb-3">
          Policy violations
        </h3>
        <div className="text-[14px] text-text-500 py-4">
          No active policy violations on your account.
        </div>
      </div>
    </AppShell>
  );
}
