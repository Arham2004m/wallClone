"use client";

import React from "react";
import { Landmark } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { KpiCard } from "@/components/ui/KpiStrip";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";

export default function MarketplaceWalletPage() {
  const { showToast } = useToast();

  return (
    <AppShell>
      <PageHeader
        title="Marketplace Wallet"
        actions={
          <Button
            variant="primary"
            size="lg"
            onClick={() => showToast("Transfer to bank initiated")}
          >
            Transfer to bank
          </Button>
        }
      />

      <div className="grid grid-cols-3 gap-4 mb-6">
        <KpiCard label="Available balance" value={`$${brand.currentBalance.toFixed(2)}`} />
        <KpiCard label="Pending balance" value="$124.50" />
        <KpiCard label="Reserved" value="$99.26" />
      </div>

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <Landmark className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[15px] font-bold text-text-900">
              Linked bank account — Checking ••••1234
            </div>
            <div className="text-[13px] text-text-500">
              Automatic bi-weekly payouts enabled
            </div>
          </div>
        </div>
        <StatusPill variant="success" label="Verified" />
      </div>

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-6">
        <h3 className="text-[16px] font-bold text-text-900 mb-3">
          Wallet activity
        </h3>
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-border-200 font-bold text-text-900">
            <tr>
              <th className="py-2">Date</th>
              <th className="py-2">Description</th>
              <th className="py-2">Status</th>
              <th className="py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-200">
            <tr>
              <td className="py-3">Dec 29, 2025</td>
              <td className="py-3">Scheduled payout settlement</td>
              <td className="py-3"><StatusPill variant="processed" label="Completed" /></td>
              <td className="py-3 text-right font-semibold text-green-600">+$458.25</td>
            </tr>
            <tr>
              <td className="py-3">Dec 15, 2025</td>
              <td className="py-3">Transfer to Checking ••••1234</td>
              <td className="py-3"><StatusPill variant="processed" label="Completed" /></td>
              <td className="py-3 text-right font-semibold">-$612.40</td>
            </tr>
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
