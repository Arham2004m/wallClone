"use client";

import React, { useState } from "react";
import { ArrowUpDown, CloudDownload, Info, Settings } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { DateRangeButton } from "@/components/ui/DateRangeButton";
import { KpiStrip } from "@/components/ui/KpiStrip";
import { useToast } from "@/components/ui/Toast";
import { catalogItems } from "@/data/catalog";

const departments = [
  { department: "OFFICE", rank: 1, gmv: 273.43, pct: "0.00%" },
  { department: "SMALL PET DURABLES", rank: 2, gmv: 105.75, pct: "0.00%" },
  { department: "HISPANIC FOODS", rank: 3, gmv: -8.55, pct: "0.00%" },
  { department: "WASTE MANAGEMENT", rank: 4, gmv: -16.51, pct: "0.00%" },
  { department: "BAKING AND MIXES", rank: 5, gmv: -21.09, pct: "0.00%" },
];

const accountAreaData = [
  { date: "Dec 22", gmv: 64 },
  { date: "Dec 23", gmv: 88 },
  { date: "Dec 24", gmv: 112 },
  { date: "Dec 25", gmv: 96 },
  { date: "Dec 26", gmv: 148 },
  { date: "Dec 27", gmv: 132 },
  { date: "Dec 28", gmv: 168 },
];

export default function AnalyticsOverviewPage() {
  const { showToast } = useToast();
  const [tab, setTab] = useState("department");

  return (
    <AppShell>
      <PageHeader title="Overview" />

      <Tabs
        uppercase
        items={[
          { id: "account", label: "ACCOUNT SALES REPORT" },
          { id: "item", label: "ITEM SALES REPORT" },
          { id: "department", label: "SALES BY DEPARTMENT" },
        ]}
        activeId={tab}
        onChange={setTab}
        className="mb-5"
      />

      {tab === "department" && (
        <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6">
          <div className="flex items-center gap-3 mb-5">
            <button
              type="button"
              onClick={() => showToast("Column settings")}
              aria-label="Configure columns"
              className="w-10 h-10 rounded-full border border-border-300 flex items-center justify-center hover:bg-bg-hover cursor-pointer"
            >
              <Settings className="w-4 h-4 text-text-700" />
            </button>
            <button
              type="button"
              onClick={() => showToast("Downloading department report")}
              aria-label="Download"
              className="w-10 h-10 rounded-full border border-border-300 flex items-center justify-center hover:bg-bg-hover cursor-pointer"
            >
              <CloudDownload className="w-4 h-4 text-text-700" />
            </button>
            <DateRangeButton range="Dec 22, 2025 - Dec 28, 2025" />
          </div>

          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-border-200 font-bold text-text-900">
              <tr>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">
                  <span className="inline-flex items-center gap-1">
                    GMV Sales rank <Info className="w-3.5 h-3.5 text-text-400" />
                    <ArrowUpDown className="w-3.5 h-3.5 text-text-400" />
                  </span>
                </th>
                <th className="py-3 px-4">
                  <span className="inline-flex items-center gap-1">
                    GMV <Info className="w-3.5 h-3.5 text-text-400" />
                  </span>
                </th>
                <th className="py-3 px-4">
                  <span className="inline-flex items-center gap-1">
                    GMV% <Info className="w-3.5 h-3.5 text-text-400" />
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-200">
              {departments.map((d) => (
                <tr key={d.department} className="hover:bg-bg-hover/40">
                  <td className="py-4 px-4 font-medium text-text-700">
                    {d.department}
                  </td>
                  <td className="py-4 px-4">{d.rank}</td>
                  <td className="py-4 px-4">
                    {d.gmv < 0
                      ? `- $${Math.abs(d.gmv).toFixed(2)}`
                      : `$${d.gmv.toFixed(2)}`}
                  </td>
                  <td className="py-4 px-4 text-green-600 font-medium">
                    {d.pct}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "account" && (
        <div className="space-y-5">
          <KpiStrip
            cells={[
              { label: "Total GMV", value: "$808.00", delta: "14.2%", deltaDirection: "up" },
              { label: "Units sold", value: "68" },
              { label: "Orders", value: "54" },
              { label: "Avg. order value", value: "$14.96" },
            ]}
          />
          <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6">
            <h3 className="text-[16px] font-bold text-text-900 mb-4">
              GMV Trend (Dec 22 - Dec 28, 2025)
            </h3>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={accountAreaData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E3E4E5" />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: "#74767C" }} />
                  <YAxis tick={{ fontSize: 12, fill: "#74767C" }} unit="$" />
                  <RechartsTooltip />
                  <Area
                    type="monotone"
                    dataKey="gmv"
                    stroke="#0053E2"
                    fill="#E9F1FD"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {tab === "item" && (
        <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6">
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-border-200 font-bold text-text-900">
              <tr>
                <th className="py-3 px-4">Item name</th>
                <th className="py-3 px-4">SKU</th>
                <th className="py-3 px-4">Units</th>
                <th className="py-3 px-4 text-right">GMV</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-200">
              {catalogItems.slice(0, 8).map((item, i) => (
                <tr key={item.sku}>
                  <td className="py-3 px-4 font-medium">{item.name}</td>
                  <td className="py-3 px-4">{item.sku}</td>
                  <td className="py-3 px-4">{18 - i * 2}</td>
                  <td className="py-3 px-4 text-right font-semibold">
                    ${((18 - i * 2) * item.price).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AppShell>
  );
}
