"use client";

import React, { useState } from "react";
import { Copy } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { KpiStrip } from "@/components/ui/KpiStrip";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";

export default function SalesRewardsPage() {
  const { showToast } = useToast();
  const [open, setOpen] = useState(true);

  return (
    <AppShell>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        footer={
          <Button variant="primary" onClick={() => setOpen(false)}>
            Continue
          </Button>
        }
      >
        <div className="text-center space-y-3">
          <h3 className="text-[20px] font-bold text-text-900">
            Welcome to {brand.marketplaceName} Sales Rewards and Attribution
          </h3>
          <p className="text-[14px] text-text-500">
            Create links to share your products and get up to 10% cash back on attributed sales.
          </p>
        </div>
      </Modal>

      <PageHeader
        title="Sales Rewards and Attribution"
        actions={
          <Button variant="primary" size="lg" onClick={() => showToast("Created tracking link")}>
            Create link
          </Button>
        }
      />

      <KpiStrip
        className="mb-5"
        cells={[
          { label: "Rewards earned", value: "$48.20" },
          { label: "Attributed sales", value: "$482.00" },
          { label: "Total clicks", value: "312" },
        ]}
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6">
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-border-200 font-bold text-text-900">
            <tr>
              <th className="py-2.5">Product</th>
              <th className="py-2.5">Link</th>
              <th className="py-2.5">Clicks</th>
              <th className="py-2.5">Sales</th>
              <th className="py-2.5 text-right">Reward</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-200">
            <tr>
              <td className="py-3 font-medium">Bigelow Herbal Tea, Mint Medley</td>
              <td className="py-3">
                <button
                  type="button"
                  onClick={() => showToast("Copied")}
                  className="inline-flex items-center gap-1.5 text-blue-500 underline cursor-pointer"
                >
                  <span>mkt.ly/r/habiyan-22</span>
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </td>
              <td className="py-3">312</td>
              <td className="py-3">$482.00</td>
              <td className="py-3 text-right font-semibold text-green-600">$48.20</td>
            </tr>
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
