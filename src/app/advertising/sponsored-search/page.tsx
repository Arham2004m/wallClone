"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { KpiStrip } from "@/components/ui/KpiStrip";
import { Tabs } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { StatusPill } from "@/components/ui/StatusPill";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";

const campaigns = [
  {
    name: "Q4 Pantry Favorites — Auto",
    active: true,
    budget: "$25.00/day",
    spend: "$142.80",
    impressions: "18,420",
    clicks: "412",
    ctr: "2.24%",
    roas: "3.85x",
  },
  {
    name: "Herbal Tea & Snacks Exact",
    active: false,
    budget: "$15.00/day",
    spend: "$64.10",
    impressions: "7,110",
    clicks: "148",
    ctr: "2.08%",
    roas: "2.90x",
  },
];

export default function SponsoredSearchPage() {
  const { showToast } = useToast();
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  const [tab, setTab] = useState("campaigns");

  return (
    <AppShell>
      <Modal
        open={welcomeOpen}
        onClose={() => setWelcomeOpen(false)}
        footer={
          <Button variant="primary" onClick={() => setWelcomeOpen(false)}>
            Next
          </Button>
        }
      >
        <div className="text-center space-y-3">
          <div className="h-32 rounded-lg bg-gradient-to-r from-blue-600 to-navy-900 flex items-center justify-center text-white font-bold text-[20px]">
            {brand.adsBrand}
          </div>
          <h3 className="text-[20px] font-bold text-text-900">
            Welcome to Sponsored Search
          </h3>
          <p className="text-[14px] text-text-500">
            Boost product visibility right where shoppers search and pay only when they click.
          </p>
          <div className="flex justify-center gap-1.5 pt-1">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            <span className="w-2 h-2 rounded-full bg-border-300" />
            <span className="w-2 h-2 rounded-full bg-border-300" />
          </div>
        </div>
      </Modal>

      <PageHeader
        title="Sponsored Search"
        actions={
          <Button variant="primary" size="lg" onClick={() => showToast("Create campaign opened")}>
            Create campaign
          </Button>
        }
      />

      <KpiStrip
        className="mb-5"
        cells={[
          { label: "Ad spend", value: "$206.90" },
          { label: "Impressions", value: "25,530" },
          { label: "Clicks", value: "560" },
          { label: "ROAS", value: "3.55x" },
        ]}
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 space-y-4">
        <Tabs
          items={[
            { id: "campaigns", label: "Campaigns", count: 2 },
            { id: "adgroups", label: "Ad groups", count: 4 },
            { id: "keywords", label: "Keywords", count: 18 },
          ]}
          activeId={tab}
          onChange={setTab}
        />

        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-border-200 font-bold text-text-900">
            <tr>
              <th className="py-3 px-3">Name</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3">Budget</th>
              <th className="py-3 px-3">Spend</th>
              <th className="py-3 px-3">Impressions</th>
              <th className="py-3 px-3">Clicks</th>
              <th className="py-3 px-3">CTR</th>
              <th className="py-3 px-3">ROAS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-200">
            {campaigns.map((c) => (
              <tr key={c.name}>
                <td className="py-3.5 px-3 font-semibold text-blue-500">{c.name}</td>
                <td className="py-3.5 px-3">
                  <StatusPill
                    variant={c.active ? "published" : "neutral"}
                    label={c.active ? "Active" : "Paused"}
                  />
                </td>
                <td className="py-3.5 px-3">{c.budget}</td>
                <td className="py-3.5 px-3">{c.spend}</td>
                <td className="py-3.5 px-3">{c.impressions}</td>
                <td className="py-3.5 px-3">{c.clicks}</td>
                <td className="py-3.5 px-3">{c.ctr}</td>
                <td className="py-3.5 px-3 font-semibold text-green-600">{c.roas}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
