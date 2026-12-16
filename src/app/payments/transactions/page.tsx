"use client";

import React, { useEffect, useMemo, useState } from "react";
import { CloudDownload } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import { DateRangeButton } from "@/components/ui/DateRangeButton";
import { TableToolbar } from "@/components/ui/TableToolbar";
import { DataTable, ColumnDef } from "@/components/ui/DataTable";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { TransactionRow } from "@/data/payments";
import { getTransactions } from "@/lib/api";

export default function TransactionsPage() {
  const { showToast } = useToast();
  const [rows, setRows] = useState<TransactionRow[] | null>(null);
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    getTransactions().then(setRows);
  }, []);

  const filtered = useMemo(() => {
    if (!rows) return [];
    let list = rows;
    if (tab !== "all") {
      list = list.filter((r) => r.type.toLowerCase() === tab);
    }
    if (search.trim()) {
      list = list.filter((r) => r.poNumber.includes(search));
    }
    return list;
  }, [rows, tab, search]);

  const columns: ColumnDef<TransactionRow>[] = [
    { key: "date", header: "Date", render: (r) => <span>{r.date}</span> },
    { key: "type", header: "Transaction type", render: (r) => <span className="font-medium">{r.type}</span> },
    { key: "poNumber", header: "PO #", render: (r) => <span>{r.poNumber}</span> },
    { key: "description", header: "Description", render: (r) => <span>{r.description}</span> },
    {
      key: "amount",
      header: "Amount",
      align: "right",
      render: (r) => (
        <span className={r.amount >= 0 ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>
          {r.amount >= 0 ? `+$${r.amount.toFixed(2)}` : `-$${Math.abs(r.amount).toFixed(2)}`}
        </span>
      ),
    },
    {
      key: "runningBalance",
      header: "Running balance",
      align: "right",
      render: (r) => <span>${r.runningBalance.toFixed(2)}</span>,
    },
  ];

  return (
    <AppShell>
      <PageHeader
        title="Transactions"
        actions={
          <>
            <DateRangeButton />
            <Button
              variant="outline"
              iconLeft={<CloudDownload className="w-4 h-4" />}
              onClick={() => showToast("Downloading transaction report")}
            >
              Download report
            </Button>
          </>
        }
      />

      <div className="bg-white rounded-lg shadow-card border border-border-200/70 p-5 space-y-4">
        <Tabs
          items={[
            { id: "all", label: "All" },
            { id: "sale", label: "Sales" },
            { id: "refund", label: "Refunds" },
            { id: "adjustment", label: "Adjustments" },
            { id: "fee", label: "Fees" },
          ]}
          activeId={tab}
          onChange={setTab}
        />

        <TableToolbar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search by PO #"
        />

        {rows === null ? (
          <TableSkeleton rows={5} />
        ) : (
          <DataTable columns={columns} data={filtered} rowKey={(r) => r.id} />
        )}
      </div>
    </AppShell>
  );
}
