"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Dropdown } from "@/components/ui/Dropdown";
import { Tabs } from "@/components/ui/Tabs";
import { EmptyState } from "@/components/ui/EmptyState";
import { DataTable, ColumnDef } from "@/components/ui/DataTable";
import { StatusPill } from "@/components/ui/StatusPill";
import { useToast } from "@/components/ui/Toast";
import { brand } from "@/config/brand";
import { ClaimRecord } from "@/data/orders";
import { getClaims } from "@/lib/api";

export default function ClaimsPage() {
  const { showToast } = useToast();
  const [tab, setTab] = useState("open");
  const [claims, setClaims] = useState<ClaimRecord[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getClaims().then(setClaims);
  }, []);

  const filtered = claims.filter((c) => {
    if (tab === "open") return c.status === "Open";
    if (tab === "action") return c.status === "Action needed";
    return c.status === "Closed";
  });

  const columns: ColumnDef<ClaimRecord>[] = [
    { key: "claimNumber", header: "Claim", render: (r) => <span className="font-semibold">{r.claimNumber}</span> },
    { key: "date", header: "Date", render: (r) => <span>{r.date}</span> },
    { key: "poNumber", header: "Purchase order", render: (r) => <span>{r.poNumber}</span> },
    { key: "trackingNumber", header: "Tracking number", render: (r) => <span>{r.trackingNumber}</span> },
    { key: "reason", header: "Reason", render: (r) => <span>{r.reason}</span> },
    { key: "customerName", header: "Customer name", render: (r) => <span>{r.customerName}</span> },
    { key: "amount", header: "Amount", render: (r) => <span>${r.amount.toFixed(2)}</span> },
    { key: "status", header: "Status", render: (r) => <StatusPill variant="neutral" label={r.status} /> },
  ];

  return (
    <AppShell>
      <PageHeader
        title="Claims"
        subtitle={`Here you can follow and manage all your Ship with ${brand.marketplaceName} claims.`}
        actions={
          <Dropdown
            trigger={
              <Button variant="primary" size="md" hasDropdown>
                Export Claims
              </Button>
            }
            options={[
              { label: "Export CSV", onClick: () => showToast("Exported claims CSV") },
              { label: "Export XLSX", onClick: () => showToast("Exported claims XLSX") },
            ]}
          />
        }
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 space-y-4">
        <Tabs
          items={[
            { id: "open", label: "Open", count: 0 },
            { id: "action", label: "Action needed", count: 0 },
            { id: "closed", label: "Closed", count: 1 },
          ]}
          activeId={tab}
          onChange={setTab}
        />

        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center h-11 border border-text-400 rounded overflow-hidden bg-white">
            <select className="h-full px-3 border-r border-border-200 text-[13px] font-medium bg-white focus:outline-none">
              <option>Claim number</option>
              <option>Purchase order</option>
            </select>
            <div className="flex-1 flex items-center px-3 gap-2">
              <Search className="w-4 h-4 text-text-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full text-[14px] focus:outline-none"
              />
            </div>
          </div>
          {["Reason", "Status"].map((lbl) => (
            <button
              key={lbl}
              type="button"
              onClick={() => showToast(`Filter by ${lbl}`)}
              className="h-10 px-4 border border-border-300 rounded-full inline-flex items-center gap-1.5 text-[13px] text-text-900 hover:bg-bg-hover cursor-pointer"
            >
              <span>{lbl}</span>
              <ChevronDown className="w-3.5 h-3.5 text-text-500" />
            </button>
          ))}
        </div>

        <DataTable
          columns={columns}
          data={filtered}
          rowKey={(r) => r.claimNumber}
          emptyContent={
            <EmptyState
              illustration="mailbox"
              title="No claims yet"
              description="Shipping claims you submit will appear here."
            />
          }
        />
      </div>
    </AppShell>
  );
}
