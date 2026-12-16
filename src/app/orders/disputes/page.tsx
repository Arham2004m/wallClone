"use client";

import React, { useEffect, useMemo, useState } from "react";
import { CloudDownload } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { TableToolbar } from "@/components/ui/TableToolbar";
import { DataTable, ColumnDef } from "@/components/ui/DataTable";
import { StatusPill } from "@/components/ui/StatusPill";
import { useToast } from "@/components/ui/Toast";
import { DisputeRecord } from "@/data/orders";
import { getDisputes } from "@/lib/api";

export default function DisputesPage() {
  const { showToast } = useToast();
  const [disputes, setDisputes] = useState<DisputeRecord[]>([]);
  const [tab, setTab] = useState("action");
  const [search, setSearch] = useState("");

  useEffect(() => {
    getDisputes().then(setDisputes);
  }, []);

  const filtered = useMemo(() => {
    let list = disputes;
    if (tab === "new") list = list.filter((d) => d.status === "New");
    if (tab === "review") list = list.filter((d) => d.status === "In review");
    if (tab === "action") list = list.filter((d) => d.status === "Action needed");
    if (tab === "closed") list = list.filter((d) => d.status === "Closed");
    if (search.trim()) {
      list = list.filter(
        (d) =>
          d.orderNumber.includes(search) || d.poNumber.includes(search)
      );
    }
    return list;
  }, [disputes, tab, search]);

  const columns: ColumnDef<DisputeRecord>[] = [
    { key: "id", header: "Dispute ID", render: (r) => <span className="font-semibold">{r.id}</span> },
    { key: "orderNumber", header: "Order #", render: (r) => <span>{r.orderNumber}</span> },
    { key: "poNumber", header: "PO #", render: (r) => <span>{r.poNumber}</span> },
    { key: "openedDate", header: "Opened", render: (r) => <span>{r.openedDate}</span> },
    { key: "reason", header: "Reason", render: (r) => <span>{r.reason}</span> },
    { key: "amount", header: "Amount", render: (r) => <span>${r.amount.toFixed(2)}</span> },
    {
      key: "status",
      header: "Status",
      render: (r) => <StatusPill variant="neutral" label={r.status} />,
    },
  ];

  return (
    <AppShell>
      <PageHeader
        title="Disputes"
        infoTooltip="Review and respond to customer order disputes"
        actions={
          <Button
            variant="link"
            iconLeft={<CloudDownload className="w-4 h-4" />}
            onClick={() => showToast("Downloading disputes report...")}
          >
            Download
          </Button>
        }
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 space-y-4">
        <Tabs
          items={[
            { id: "new", label: "New", count: 0 },
            { id: "review", label: "In review", count: 0 },
            { id: "action", label: "Action needed", count: 0 },
            { id: "closed", label: "Closed", count: 2 },
            { id: "all", label: "All", count: 2 },
          ]}
          activeId={tab}
          onChange={setTab}
        />

        <TableToolbar
          searchFields={[
            { value: "order", label: "Order #" },
            { value: "po", label: "PO #" },
          ]}
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search by Order #"
          onFiltersClick={() => showToast("Filters opened")}
        />

        {filtered.length === 0 ? (
          <div className="py-12 text-center text-[14px] font-medium text-red-600">
            No disputes found in Action Needed status
          </div>
        ) : (
          <DataTable columns={columns} data={filtered} rowKey={(r) => r.id} />
        )}
      </div>
    </AppShell>
  );
}
