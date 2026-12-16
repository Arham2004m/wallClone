"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { StatusPill } from "@/components/ui/StatusPill";
import { useToast } from "@/components/ui/Toast";

const promos = [
  {
    name: "Winter Pantry Rollback",
    type: "Rollback",
    items: 9,
    start: "Dec 15, 2025",
    end: "Jan 10, 2026",
    status: "Active",
  },
  {
    name: "New Year Snack Clearance",
    type: "Clearance",
    items: 4,
    start: "Jan 01, 2026",
    end: "Jan 20, 2026",
    status: "Scheduled",
  },
];

export default function PromotionsPage() {
  const { showToast } = useToast();
  const [tab, setTab] = useState("active");

  return (
    <AppShell>
      <PageHeader
        title="Promotions"
        subtitle="Set up Reduced price, Clearance, and Rollback campaigns."
        actions={
          <Button variant="primary" size="lg" onClick={() => showToast("Create promotion wizard opened")}>
            Create promotion
          </Button>
        }
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 space-y-4">
        <Tabs
          items={[
            { id: "active", label: "Active", count: 1 },
            { id: "scheduled", label: "Scheduled", count: 1 },
            { id: "expired", label: "Expired", count: 0 },
            { id: "drafts", label: "Drafts", count: 0 },
          ]}
          activeId={tab}
          onChange={setTab}
        />

        <table className="w-full text-left text-[14px]">
          <thead className="border-b border-border-200 font-bold text-text-900">
            <tr>
              <th className="py-3 px-4">Promotion name</th>
              <th className="py-3 px-4">Type</th>
              <th className="py-3 px-4">Items</th>
              <th className="py-3 px-4">Start</th>
              <th className="py-3 px-4">End</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-200">
            {promos.map((p) => (
              <tr key={p.name}>
                <td className="py-3.5 px-4 font-semibold text-text-900">{p.name}</td>
                <td className="py-3.5 px-4">{p.type}</td>
                <td className="py-3.5 px-4">{p.items}</td>
                <td className="py-3.5 px-4">{p.start}</td>
                <td className="py-3.5 px-4">{p.end}</td>
                <td className="py-3.5 px-4">
                  <StatusPill
                    variant={p.status === "Active" ? "published" : "new"}
                    label={p.status}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
