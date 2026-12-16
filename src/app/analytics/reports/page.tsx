"use client";

import React from "react";
import { FileCheck2 } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { useToast } from "@/components/ui/Toast";

const groups = [
  {
    title: "Sales",
    items: [
      { name: "Account Sales Summary", desc: "Daily GMV, units, and order count." },
      { name: "Item Performance Report", desc: "SKU-level conversion and revenue." },
    ],
  },
  {
    title: "Inventory",
    items: [
      { name: "Stockout & Restock Report", desc: "Items at risk of going out of stock." },
      { name: "Catalog Health Export", desc: "Listing status and inventory levels." },
    ],
  },
  {
    title: "Advertising",
    items: [
      { name: "Campaign Attribution", desc: "ROAS, ad spend, and attributed sales." },
    ],
  },
  {
    title: "Payments",
    items: [
      { name: "Reconciliation Report", desc: "Line-item settlement and fee details." },
    ],
  },
];

export default function AnalyticsReportsPage() {
  const { showToast } = useToast();

  return (
    <AppShell>
      <PageHeader title="Reports" />

      <div className="space-y-6 mb-8">
        {groups.map((g) => (
          <section key={g.title}>
            <h2 className="text-[18px] font-bold text-text-900 mb-3">{g.title}</h2>
            <div className="grid grid-cols-2 gap-4">
              {g.items.map((r) => (
                <div
                  key={r.name}
                  className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <FileCheck2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[15px] font-bold text-text-900">{r.name}</div>
                      <p className="text-[13px] text-text-500 mt-0.5">{r.desc}</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => showToast(`Requested ${r.name}`)}
                  >
                    Download
                  </Button>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6">
        <h3 className="text-[16px] font-bold text-text-900 mb-3">
          Recently requested
        </h3>
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-border-200 font-bold text-text-900">
            <tr>
              <th className="py-2.5">Report name</th>
              <th className="py-2.5">Requested on</th>
              <th className="py-2.5">Status</th>
              <th className="py-2.5 text-right">Download</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-200">
            <tr>
              <td className="py-3 font-medium">Account Sales Summary</td>
              <td className="py-3">Dec 29, 2025</td>
              <td className="py-3">
                <StatusPill variant="processed" label="Ready" />
              </td>
              <td className="py-3 text-right">
                <button
                  type="button"
                  onClick={() => showToast("Downloading CSV")}
                  className="text-blue-500 underline cursor-pointer"
                >
                  Download
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
