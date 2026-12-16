"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Box,
  CheckCircle2,
  CircleDollarSign,
  Lightbulb,
  Star,
  Truck,
} from "lucide-react";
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
import { KpiStrip } from "@/components/ui/KpiStrip";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { brand } from "@/config/brand";

const salesChart7d = [
  { day: "Dec 23", gmv: 142 },
  { day: "Dec 24", gmv: 198 },
  { day: "Dec 25", gmv: 164 },
  { day: "Dec 26", gmv: 230 },
  { day: "Dec 27", gmv: 215 },
  { day: "Dec 28", gmv: 274 },
  { day: "Dec 29", gmv: 312 },
];

const salesChart30d = [
  { day: "Dec 1", gmv: 95 },
  { day: "Dec 6", gmv: 138 },
  { day: "Dec 11", gmv: 175 },
  { day: "Dec 16", gmv: 162 },
  { day: "Dec 21", gmv: 240 },
  { day: "Dec 25", gmv: 164 },
  { day: "Dec 29", gmv: 312 },
];

export default function HomePage() {
  const [range, setRange] = useState<"7d" | "30d">("7d");

  return (
    <AppShell>
      {/* Top light-blue band matching 02_home_dashboard.jpg */}
      <div className="bg-[#EDF4FF] -mx-8 -mt-6 px-8 pt-4 pb-5 mb-6 border-b border-border-200/60">
        {/* Tip bar */}
        <div className="bg-white rounded-lg shadow-card border border-border-200/70 px-5 py-2.5 flex items-center justify-between gap-4 mb-3.5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
              <Lightbulb className="w-4 h-4 text-blue-600" />
            </div>
            <span className="text-[14px] text-text-900">
              Keep your price competitive for several items.
            </span>
          </div>
          <Link href="/pricing">
            <Button variant="outline" size="sm">
              Match prices
            </Button>
          </Link>
        </div>

        {/* KPI strip */}
        <KpiStrip
          cells={[
            {
              label: "Today's Orders",
              value: "1",
              info: "Orders received today",
              icon: <Box className="w-4 h-4" />,
            },
            {
              label: "Unshipped Orders",
              value: "1",
              info: "Orders awaiting shipment",
              icon: <Truck className="w-4 h-4" />,
            },
            {
              label: "Account Rating",
              value: brand.accountRating.toFixed(2),
              info: "Overall seller performance rating",
              icon: <Star className="w-4 h-4 fill-blue-600 text-blue-600" />,
            },
            {
              label: "Current Balance",
              value: `$${brand.currentBalance.toFixed(2)}`,
              info: "Available payout balance",
              icon: <CircleDollarSign className="w-4 h-4" />,
            },
          ]}
        />

        <div className="mt-3 flex items-center justify-between text-[12px] text-text-500">
          <span>
            Welcome back, <strong className="text-text-900">{brand.sellerName}</strong>
          </span>
          <span>Monday, Dec 29, 2025</span>
        </div>
      </div>

      {/* Grow your business section */}
      <h2 className="text-[20px] leading-7 font-bold text-text-900 mb-4">
        Grow your business
      </h2>

      <div className="grid grid-cols-12 gap-5 mb-8">
        {/* Big left promo card */}
        <div className="col-span-6 bg-[#D9E8FB] rounded-xl p-8 flex flex-col justify-between min-h-[290px] relative overflow-hidden shadow-card">
          <div className="relative z-10 max-w-md mx-auto text-center my-auto">
            <h3 className="text-[28px] leading-[36px] font-bold text-text-900">
              List customer favorites &amp; get up to 100% off referral fees*!
            </h3>
            <p className="mt-3 text-[14px] text-text-700">
              Sell popular items with the Assortment Growth dashboard.
            </p>
            <div className="mt-5">
              <Link href="/growth/assortment">
                <Button variant="primary" size="md">
                  Go to dashboard and view conditions
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Right stacked cards */}
        <div className="col-span-6 flex flex-col gap-4">
          <div className="bg-white rounded-xl shadow-card border border-border-200/70 p-5 flex items-center gap-5 flex-1">
            <div className="w-24 h-24 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
                <rect x="18" y="10" width="28" height="44" rx="5" fill="#0053E2" />
                <circle cx="32" cy="30" r="6" fill="#FFC220" />
                <circle cx="14" cy="20" r="3" fill="#0071DC" />
                <circle cx="50" cy="42" r="3" fill="#FFC220" />
              </svg>
            </div>
            <div>
              <h3 className="text-[16px] font-bold text-text-900">
                Accelerate your growth
              </h3>
              <p className="mt-1 text-[13px] text-text-500">
                Turn shoppers into customers by advertising with{" "}
                {brand.marketplaceName} Sponsored Search.
              </p>
              <div className="mt-3">
                <Link href="/advertising">
                  <Button variant="outline" size="sm">
                    Start advertising
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-card border border-border-200/70 p-5 flex items-center gap-5 flex-1">
            <div className="w-24 h-24 rounded-lg bg-navy-900 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
                <path
                  d="M12 46L26 32L36 38L52 18"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="46" cy="20" r="7" fill="#FFC220" />
                <text
                  x="46"
                  y="23"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#041E42"
                >
                  $
                </text>
              </svg>
            </div>
            <div>
              <h3 className="text-[16px] font-bold text-text-900">
                Sellers who accept listing suggestions see an uplift
              </h3>
              <p className="mt-1 text-[13px] text-text-500">
                Improving your catalog quality and pricing helps boost conversion
                in Success Hub.
              </p>
              <div className="mt-3">
                <Link href="/growth">
                  <Button variant="outline" size="sm">
                    Open Success Hub
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* [design] lower dashboard widgets */}
      <div className="grid grid-cols-12 gap-5">
        {/* Sales overview chart */}
        <div className="col-span-8 bg-white rounded-lg shadow-card border border-border-200/70 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[16px] font-bold text-text-900">
                Sales overview
              </h3>
              <p className="text-[12px] text-text-500">
                Gross merchandise value (GMV)
              </p>
            </div>
            <div className="inline-flex rounded-full border border-border-200 p-0.5 bg-bg-page">
              <button
                type="button"
                onClick={() => setRange("7d")}
                className={`px-3 py-1 rounded-full text-[12px] font-semibold cursor-pointer ${
                  range === "7d"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-text-500"
                }`}
              >
                7 days
              </button>
              <button
                type="button"
                onClick={() => setRange("30d")}
                className={`px-3 py-1 rounded-full text-[12px] font-semibold cursor-pointer ${
                  range === "30d"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-text-500"
                }`}
              >
                30 days
              </button>
            </div>
          </div>

          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={range === "7d" ? salesChart7d : salesChart30d}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E3E4E5" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#74767C" }} />
                <YAxis tick={{ fontSize: 12, fill: "#74767C" }} unit="$" />
                <RechartsTooltip />
                <Line
                  type="monotone"
                  dataKey="gmv"
                  stroke="#0053E2"
                  strokeWidth={2.5}
                  dot={{ r: 3.5, fill: "#0053E2" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Your tasks + Account health */}
        <div className="col-span-4 flex flex-col gap-5">
          <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5">
            <h3 className="text-[16px] font-bold text-text-900 mb-3">
              Your tasks
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              <li className="flex items-center justify-between">
                <Link href="/orders" className="text-blue-500 hover:underline">
                  Ship 1 unshipped order
                </Link>
                <StatusPill variant="new" label="Due today" />
              </li>
              <li className="flex items-center justify-between">
                <Link href="/pricing" className="text-blue-500 hover:underline">
                  Resolve 1 pricing rule violation
                </Link>
                <StatusPill variant="warning" label="Action" />
              </li>
              <li className="flex items-center justify-between">
                <Link
                  href="/catalog/unpublished"
                  className="text-blue-500 hover:underline"
                >
                  Review 26 unpublished items
                </Link>
                <StatusPill variant="unpublished" label="26 items" />
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[16px] font-bold text-text-900">
                Account health
              </h3>
              <Link
                href="/performance"
                className="text-[12px] text-blue-500 hover:underline"
              >
                View details
              </Link>
            </div>
            <div className="flex items-center gap-2 text-[14px] font-semibold text-green-600 mb-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Good standing</span>
            </div>
            <div className="text-[12px] text-text-500 space-y-1">
              <div className="flex justify-between">
                <span>On-time delivery</span>
                <span className="font-semibold text-text-900">97.8%</span>
              </div>
              <div className="flex justify-between">
                <span>Valid tracking rate</span>
                <span className="font-semibold text-text-900">99.2%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent orders mini-table */}
      <div className="mt-5 bg-white rounded-lg shadow-card border border-border-200/70 p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[16px] font-bold text-text-900">Recent orders</h3>
          <Link
            href="/orders"
            className="text-[13px] text-blue-500 hover:underline font-semibold"
          >
            View all orders
          </Link>
        </div>
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-border-200 text-text-700 font-bold">
            <tr>
              <th className="py-2">Purchase order#</th>
              <th className="py-2">Order date</th>
              <th className="py-2">Customer</th>
              <th className="py-2">Total</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-200">
            <tr>
              <td className="py-2.5">
                <Link
                  href="/orders/129036437946291"
                  className="text-blue-500 underline"
                >
                  129036437946291
                </Link>
              </td>
              <td className="py-2.5">12/29/2025</td>
              <td className="py-2.5">Joseph Roderiguez</td>
              <td className="py-2.5">$13.53</td>
              <td className="py-2.5">
                <StatusPill variant="new" label="New" />
              </td>
            </tr>
            <tr>
              <td className="py-2.5">
                <Link
                  href="/orders/129036437946290"
                  className="text-blue-500 underline"
                >
                  129036437946290
                </Link>
              </td>
              <td className="py-2.5">12/28/2025</td>
              <td className="py-2.5">Maria Garcia</td>
              <td className="py-2.5">$24.95</td>
              <td className="py-2.5">
                <StatusPill variant="published" label="Shipped" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
