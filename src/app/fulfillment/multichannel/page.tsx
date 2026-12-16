"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { TableToolbar } from "@/components/ui/TableToolbar";
import { EmptyState } from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/Toast";

export default function MultichannelOrdersPage() {
  const { showToast } = useToast();
  const [search, setSearch] = useState("");

  return (
    <AppShell>
      <PageHeader
        title="Multichannel Orders"
        actions={
          <>
            <Button variant="link" onClick={() => showToast("Submission status opened")}>
              Submission status
            </Button>
            <Button variant="outline" disabled>
              Manage fulfillment
            </Button>
          </>
        }
      />

      {/* Blue banner with orange truck */}
      <div className="bg-blue-50 border border-blue-200/70 rounded-lg px-6 py-4 mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center shrink-0">
            <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
              <rect x="4" y="14" width="26" height="18" rx="2" fill="#F47B20" />
              <path d="M30 20H40L44 26V32H30V20Z" fill="#FFC220" />
              <circle cx="13" cy="34" r="4" fill="#2E2F32" />
              <circle cx="37" cy="34" r="4" fill="#2E2F32" />
            </svg>
          </div>
          <div>
            <div className="text-[15px] font-bold text-text-900">
              Fulfill to multiple sales channels
            </div>
            <p className="text-[13px] text-text-700">
              Use your existing inventory to fulfill orders from other e-commerce sites and marketplaces.
            </p>
          </div>
        </div>
        <Button variant="primary" onClick={() => showToast("Add sales channel modal opened")}>
          Add sales channel
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 space-y-4">
        <TableToolbar
          searchFields={[{ value: "order", label: "Customer order #" }]}
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search"
          onFiltersClick={() => showToast("Filters opened")}
          columnsLabel="Configure"
          columnsCount={10}
          onColumnsClick={() => showToast("Configure columns")}
          onDownloadClick={() => showToast("Downloading multichannel orders")}
        />

        <div className="overflow-x-auto thin-scrollbar">
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-border-200 font-bold text-text-900 whitespace-nowrap">
              <tr>
                <th className="py-3 px-3">Customer order #</th>
                <th className="py-3 px-3">Customer</th>
                <th className="py-3 px-3">Sales channel</th>
                <th className="py-3 px-3">Order date</th>
                <th className="py-3 px-3">Delivered by</th>
                <th className="py-3 px-3">Ship to</th>
                <th className="py-3 px-3">SKU</th>
                <th className="py-3 px-3">Qty</th>
                <th className="py-3 px-3">Tracking #</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Action</th>
              </tr>
            </thead>
          </table>
        </div>

        <EmptyState
          illustration="box"
          title="No multichannel orders yet"
          description="Connect a sales channel above to start fulfilling external orders."
        />
      </div>
    </AppShell>
  );
}
