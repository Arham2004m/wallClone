"use client";

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { DateRangeButton } from "@/components/ui/DateRangeButton";
import { KpiStrip } from "@/components/ui/KpiStrip";
import { brand } from "@/config/brand";
import { catalogItems } from "@/data/catalog";

const gmvSeries = [
  { date: "Dec 1", gmv: 110 },
  { date: "Dec 8", gmv: 165 },
  { date: "Dec 15", gmv: 210 },
  { date: "Dec 22", gmv: 245 },
  { date: "Dec 29", gmv: 312 },
];

export default function FulfillmentSalesPage() {
  return (
    <AppShell>
      <PageHeader
        title={`${brand.fulfillmentShort} Sales`}
        actions={<DateRangeButton />}
      />

      <KpiStrip
        className="mb-5"
        cells={[
          { label: "GMV", value: "$1,042.50" },
          { label: "Units sold", value: "94" },
          { label: "Orders", value: "72" },
          { label: "Avg. order value", value: "$14.48" },
        ]}
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 mb-5">
        <h3 className="text-[16px] font-bold text-text-900 mb-4">GMV by day</h3>
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={gmvSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E3E4E5" />
              <XAxis dataKey="date" tick={{ fontSize: 12, fill: "#74767C" }} />
              <YAxis tick={{ fontSize: 12, fill: "#74767C" }} unit="$" />
              <RechartsTooltip />
              <Line type="monotone" dataKey="gmv" stroke="#0053E2" strokeWidth={2.5} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6">
        <h3 className="text-[16px] font-bold text-text-900 mb-3">Top items</h3>
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-border-200 font-bold text-text-900">
            <tr>
              <th className="py-2">Item name</th>
              <th className="py-2">SKU</th>
              <th className="py-2">Units sold</th>
              <th className="py-2 text-right">GMV</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-200">
            {catalogItems.slice(0, 5).map((item, idx) => (
              <tr key={item.sku}>
                <td className="py-3 font-medium text-text-900">{item.name}</td>
                <td className="py-3">{item.sku}</td>
                <td className="py-3">{28 - idx * 4}</td>
                <td className="py-3 text-right font-semibold">
                  ${((28 - idx * 4) * item.price).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
