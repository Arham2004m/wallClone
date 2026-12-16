"use client";

import React from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { KpiStrip } from "@/components/ui/KpiStrip";
import { Banner } from "@/components/ui/Banner";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

const programs = [
  {
    name: "Q4 Grocery Price Match Incentive",
    discount: "Up to 25% referral fee reduction",
    eligible: 8,
    ends: "Jan 15, 2026",
  },
  {
    name: "Customer Favorites Fast-Mover Credit",
    discount: "15% referral fee rebate",
    eligible: 4,
    ends: "Jan 31, 2026",
  },
];

export default function IncentivesPage() {
  const { showToast } = useToast();

  return (
    <AppShell>
      <PageHeader
        title="Incentives"
        subtitle="Lower your referral fees by opting into competitive pricing programs."
      />

      <KpiStrip
        className="mb-5"
        cells={[
          { label: "Eligible items", value: "12" },
          { label: "Active incentives", value: "1" },
          { label: "Savings earned (30d)", value: "$42.80" },
        ]}
      />

      <Banner variant="info" className="mb-5">
        Opting in automatically applies fee discounts when your item meets the target price threshold.
      </Banner>

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 overflow-hidden">
        <table className="w-full text-left text-[14px]">
          <thead className="border-b border-border-200 font-bold text-text-900">
            <tr>
              <th className="px-5 py-3.5">Incentive program</th>
              <th className="px-5 py-3.5">Benefit</th>
              <th className="px-5 py-3.5">Eligible items</th>
              <th className="px-5 py-3.5">Ends</th>
              <th className="px-5 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-200">
            {programs.map((p) => (
              <tr key={p.name}>
                <td className="px-5 py-4 font-semibold text-text-900">{p.name}</td>
                <td className="px-5 py-4 text-green-600 font-medium">{p.discount}</td>
                <td className="px-5 py-4">{p.eligible}</td>
                <td className="px-5 py-4">{p.ends}</td>
                <td className="px-5 py-4 text-right">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => showToast(`Opted into ${p.name}`)}
                  >
                    Opt in
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
