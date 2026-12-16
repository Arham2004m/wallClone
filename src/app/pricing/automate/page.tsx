"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { StatusPill } from "@/components/ui/StatusPill";
import { useToast } from "@/components/ui/Toast";

const strategies = [
  {
    name: "Competitive price",
    description: "Automatically match external competitor prices within your min/max floor.",
    items: 12,
    status: "Active",
  },
  {
    name: "Win Buy Box",
    description: "Stay $0.05 below the current Buy Box offer when margin allows.",
    items: 6,
    status: "Active",
  },
  {
    name: "Custom Holiday Margin",
    description: "Maintain at least 18% gross margin on seasonal grocery items.",
    items: 3,
    status: "Paused",
  },
];

export default function AutomatePricingPage() {
  const { showToast } = useToast();
  const [tab, setTab] = useState("strategies");

  return (
    <AppShell>
      <PageHeader
        title="Automate pricing"
        subtitle="Create automated repricing strategies to stay competitive and win the Buy Box."
        actions={
          <Button variant="primary" size="lg" onClick={() => showToast("Strategy builder opened")}>
            Create strategy
          </Button>
        }
      />

      <Tabs
        items={[
          { id: "strategies", label: "Strategies", count: 3 },
          { id: "assigned", label: "Assigned items", count: 21 },
          { id: "activity", label: "Activity" },
        ]}
        activeId={tab}
        onChange={setTab}
        className="mb-5"
      />

      <div className="grid grid-cols-3 gap-5">
        {strategies.map((s) => (
          <div
            key={s.name}
            className="bg-white rounded-lg shadow-card border border-border-200/70 p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-[16px] font-bold text-text-900">{s.name}</h3>
                <StatusPill
                  variant={s.status === "Active" ? "published" : "neutral"}
                  label={s.status}
                />
              </div>
              <p className="text-[13px] text-text-500">{s.description}</p>
            </div>
            <div className="mt-5 pt-4 border-t border-border-200 flex items-center justify-between">
              <span className="text-[13px] font-semibold text-text-700">
                {s.items} assigned items
              </span>
              <Button variant="outline" size="sm" onClick={() => showToast(`Editing ${s.name}`)}>
                Edit
              </Button>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
