"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Copy, FileText } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { TableToolbar } from "@/components/ui/TableToolbar";
import { DataTable, ColumnDef } from "@/components/ui/DataTable";
import { StatusPill } from "@/components/ui/StatusPill";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { ActivityFeedRow } from "@/data/catalog";
import { getActivityFeeds } from "@/lib/api";

export default function ActivityFeedPage() {
  const { showToast } = useToast();
  const [rows, setRows] = useState<ActivityFeedRow[] | null>(null);
  const [tab, setTab] = useState("uploads");
  const [search, setSearch] = useState("");

  useEffect(() => {
    getActivityFeeds().then(setRows);
  }, []);

  const filtered = useMemo(() => {
    if (!rows) return [];
    if (!search.trim()) return rows;
    const q = search.toLowerCase();
    return rows.filter(
      (r) =>
        r.feedId.toLowerCase().includes(q) ||
        r.fileName.toLowerCase().includes(q)
    );
  }, [rows, search]);

  const columns: ColumnDef<ActivityFeedRow>[] = [
    {
      key: "dateCreated",
      header: "Date created",
      sortable: true,
      render: (r) => <span>{r.dateCreated}</span>,
    },
    {
      key: "fileName",
      header: "SKU or file name",
      render: (r) => <span className="font-medium text-text-900">{r.fileName}</span>,
    },
    {
      key: "feedId",
      header: "Feed ID",
      render: (r) => (
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(r.feedId);
            showToast("Copied");
          }}
          className="inline-flex items-center gap-1.5 text-text-700 hover:text-blue-600 cursor-pointer"
        >
          <span>{r.feedId}</span>
          <Copy className="w-3.5 h-3.5 text-text-500" />
        </button>
      ),
    },
    {
      key: "errors",
      header: "Errors",
      render: (r) => <span>{r.errors}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (r) => <StatusPill variant="processed" label={r.status} />,
    },
    {
      key: "feedType",
      header: "Feed type",
      render: (r) => <span>{r.feedType}</span>,
    },
    {
      key: "errorReport",
      header: "Error report",
      render: () => (
        <span className="inline-flex items-center gap-1 text-text-400 text-[13px]">
          <FileText className="w-3.5 h-3.5" />
          None
        </span>
      ),
    },
  ];

  return (
    <AppShell>
      <PageHeader title="Activity Feed" />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 space-y-4">
        <Tabs
          items={[
            { id: "uploads", label: "Uploads" },
            { id: "downloads", label: "Downloads" },
          ]}
          activeId={tab}
          onChange={setTab}
        />

        <TableToolbar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search by feed id"
          onFiltersClick={() => showToast("Filters opened")}
          columnsLabel="Configure"
          onColumnsClick={() => showToast("Configure columns")}
          onRefreshClick={() => {
            setRows(null);
            getActivityFeeds().then(setRows);
          }}
        />

        {rows === null ? (
          <TableSkeleton rows={4} />
        ) : (
          <DataTable
            columns={columns}
            data={filtered}
            rowKey={(r) => r.id}
            sortKey="dateCreated"
            sortDir="desc"
            onSortChange={() => {}}
          />
        )}
      </div>
    </AppShell>
  );
}
