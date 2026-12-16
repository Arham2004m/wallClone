"use client";

import React from "react";
import { FileCheck2 } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";

const salesReports = [
  {
    title: "Orders",
    desc: `Detailed ${brand.fulfillmentShort} order and unit shipment breakdown.`,
  },
  {
    title: "Customer returns",
    desc: "Itemized customer returns, reasons, and disposition status.",
  },
  {
    title: "Multi-box items",
    desc: "Tracking and dimension summary for multi-box SKUs.",
  },
];

const growthReports = [
  {
    title: "Item conversion",
    desc: "Traffic, conversion rate, and buy-box performance by item.",
  },
  {
    title: "GMV penetration",
    desc: `Share of your total GMV fulfilled through ${brand.fulfillmentShort}.`,
  },
  {
    title: "Inventory health",
    desc: "Days of supply, aged units, and restock recommendations.",
  },
  {
    title: "Storage fees",
    desc: "Monthly warehouse storage charges by SKU and tier.",
  },
];

export default function FulfillmentReportsPage() {
  const { showToast } = useToast();

  return (
    <AppShell>
      <PageHeader title="Reports" />

      <div className="space-y-8">
        <section>
          <h2 className="text-[18px] font-bold text-text-900 mb-3">Sales</h2>
          <div className="grid grid-cols-2 gap-4">
            {salesReports.map((r) => (
              <div
                key={r.title}
                className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 flex items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[15px] font-bold text-text-900">{r.title}</div>
                    <p className="text-[13px] text-text-500 mt-0.5">{r.desc}</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => showToast(`Downloading ${r.title} report...`)}
                >
                  Download
                </Button>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-[18px] font-bold text-text-900 mb-3">Growth</h2>
          <div className="grid grid-cols-2 gap-4">
            {growthReports.map((r) => (
              <div
                key={r.title}
                className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 flex items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[15px] font-bold text-text-900">{r.title}</div>
                    <p className="text-[13px] text-text-500 mt-0.5">{r.desc}</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => showToast(`Downloading ${r.title} report...`)}
                >
                  Download
                </Button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
